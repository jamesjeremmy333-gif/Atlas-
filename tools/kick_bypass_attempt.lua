-- tools/kick_bypass_attempt.lua
-- Client-side attempt to defeat the "This account has been banned for
-- exploiting." kick (Error Code 267 = server-side Player:Kick from the
-- experience itself). Three experiments, all logged:
--
--   1. Client-side kick interception: any Kick through client Lua (namecall
--      "Kick" on the local player) is dropped and logged. A server kick never
--      goes through client Lua, so this stays silent if the kick is server-side.
--   2. Handshake block: for BLOCK_SECONDS after join, every outgoing remote
--      call (FireServer / InvokeServer) is dropped. If the ban kick depends on
--      anything the client sends, it stops here and the dropped summary names
--      the remote. If the kick still lands at the same time, it is a pure
--      server-side timer. BLOCK_ONLY (name -> true) narrows the block to the
--      named remotes; an empty table blocks everything.
--   3. Server hop: after HOP_DELAY seconds, teleport to another server of the
--      same place and re-queue this script (needs queue_on_teleport and the
--      script readable by readfile). Tests whether the ban list is checked per
--      join or cached per server start: servers started before the ban would
--      not know the UserId. The kick lands about 1.6 s after this script
--      starts, so HOP_DELAY defaults to 0.3 s and the target comes from the
--      public server list cached in atlas1/bypass-jobs.txt.
--
-- On the "Server Kick Message" console line the script logs the exact text and
-- tries to wipe the developer console (LogService:ClearOutput under thread
-- identity 5). The kick itself is not undone by that; only the line is hidden.
--
-- Log: atlas1/bypass-<userId>.jsonl (append, one JSON object per line).
-- Stop: getgenv().bypassAttempt.stop()
--
-- CONFIG below is the whole control surface. HOP = 0 disables experiment 3,
-- BLOCK_SECONDS = 0 disables experiment 2.

if type(getgenv) ~= "function" then
    return warn("bypass_attempt: getgenv is missing; this is not an executor")
end

local previous = getgenv().bypassAttempt
if previous and previous.stop then
    previous.stop()
end

local CONFIG = {
    BLOCK_SECONDS = 8,
    HOP = 0,
    HOP_DELAY = 0.3,
    SCRIPT_PATH = "tools/kick_bypass_attempt.lua",
    -- Place to hop into and to read the public server list from. Fixed so the
    -- list can be cached (atlas1/bypass-jobs.txt) from any experience before
    -- the account joins BSS.
    PLACE_ID = 1537690962,
    -- Remote names to block during BLOCK_SECONDS, keyed by GetFullName().
    -- Empty table = every outgoing remote is dropped.
    -- Example: BLOCK_ONLY = { ["ReplicatedStorage.Events.RuneEvent"] = true },
    BLOCK_ONLY = {},
}

local Players = game:GetService("Players")
local LogService = game:GetService("LogService")
local player = Players.LocalPlayer
if not player then
    return warn("bypass_attempt: LocalPlayer is missing")
end
if type(writefile) ~= "function" then
    return warn("bypass_attempt: writefile is missing; nothing can be recorded")
end

local outDir = "atlas1"
local outPath = string.format("%s/bypass-%d.jsonl", outDir, player.UserId)
if type(isfolder) == "function" and type(makefolder) == "function" and not isfolder(outDir) then
    pcall(makefolder, outDir)
end

local append = type(appendfile) == "function" and appendfile or nil

local function fileExists(path)
    if type(isfile) == "function" then
        local ok, result = pcall(isfile, path)
        return ok and result == true
    end
    if type(is_file) == "function" then
        local ok, result = pcall(is_file, path)
        return ok and result == true
    end
    return false
end

local stored = ""
local fileReady = fileExists(outPath)
if fileReady and type(readfile) == "function" then
    local ok, text = pcall(readfile, outPath)
    if ok and type(text) == "string" then
        stored = text
    end
end

local started = os.clock()
local pending = {}
local writeWarned = false

local function escape(text)
    return (text:gsub('[%c\\"]', function(ch)
        if ch == '"' then return '\\"' end
        if ch == "\\" then return "\\\\" end
        if ch == "\n" then return "\\n" end
        if ch == "\r" then return "\\r" end
        if ch == "\t" then return "\\t" end
        return string.format("\\u%04x", ch:byte())
    end))
end

local function clip(text, limit)
    text = tostring(text)
    if #text > limit then
        return text:sub(1, limit) .. "..."
    end
    return text
end

local function quote(text)
    return '"' .. escape(clip(text, 400)) .. '"'
end

-- appendfile in some executors refuses a missing file ("file does not exist").
-- The first flush creates the file with writefile, later flushes append; a
-- failed append rewrites the whole log from stored.
local function flush()
    if #pending == 0 then
        return
    end
    local chunk = table.concat(pending, "\n") .. "\n"
    pending = {}
    if append and fileReady then
        local ok = pcall(append, outPath, chunk)
        if ok then
            stored = stored .. chunk
            return
        end
    end
    stored = stored .. chunk
    local ok, err = pcall(writefile, outPath, stored)
    fileReady = ok
    if not ok and not writeWarned then
        writeWarned = true
        warn("bypass_attempt: write failed: " .. tostring(err))
    end
end

local function note(kind, name, detail)
    local fields = { string.format('"t":%.3f', os.clock() - started), '"k":' .. quote(kind) }
    if name then
        fields[#fields + 1] = '"n":' .. quote(name)
    end
    if detail then
        fields[#fields + 1] = '"d":' .. quote(detail)
    end
    pending[#pending + 1] = "{" .. table.concat(fields, ",") .. "}"
    if #pending >= 100 then
        flush()
    end
end

local dropped = {}
local blocking = CONFIG.BLOCK_SECONDS > 0
local restores = {}
local connections = {}
local running = true
local hopAfterKick

local function dropSummary()
    local parts, total = {}, 0
    for name, count in pairs(dropped) do
        total = total + count
        if #parts < 12 then
            parts[#parts + 1] = string.format("%s x%d", name, count)
        end
    end
    return string.format("blocked=%d [%s]", total, table.concat(parts, "; "))
end

local blockOnlyCount = 0
for _ in pairs(CONFIG.BLOCK_ONLY) do
    blockOnlyCount = blockOnlyCount + 1
end

note("start", "attempt", string.format("user=%d place=%s job=%s block=%d hop=%d only=%d",
    player.UserId, tostring(game.PlaceId), tostring(game.JobId), CONFIG.BLOCK_SECONDS, CONFIG.HOP, blockOnlyCount))
flush()

if type(hookmetamethod) == "function" and type(getnamecallmethod) == "function" then
    local original
    original = hookmetamethod(game, "__namecall", function(self, ...)
        local method = getnamecallmethod()
        if method == "Kick" and self == player then
            note("kick_client", "namecall", "client-side Kick dropped")
            flush()
            return
        end
        if blocking and (method == "FireServer" or method == "InvokeServer") and typeof(self) == "Instance" then
            local remoteName = self:GetFullName()
            if next(CONFIG.BLOCK_ONLY) == nil or CONFIG.BLOCK_ONLY[remoteName] then
                local key = method .. " " .. remoteName
                dropped[key] = (dropped[key] or 0) + 1
                return
            end
        end
        return original(self, ...)
    end)
    if type(original) == "function" then
        restores[#restores + 1] = function()
            hookmetamethod(game, "__namecall", original)
        end
        note("hook", "namecall", "installed")
    else
        note("hook", "namecall", "hookmetamethod returned no original function")
    end
else
    note("hook", "namecall", "hookmetamethod or getnamecallmethod is missing; experiments 1 and 2 are off")
end
flush()

if blocking then
    task.delay(CONFIG.BLOCK_SECONDS, function()
        blocking = false
        note("block_end", "remotes", dropSummary())
        flush()
    end)
end

connections[#connections + 1] = LogService.MessageOut:Connect(function(line, messageType)
    if not running then
        return
    end
    local lower = string.lower(line)
    if not string.find(lower, "server kick message", 1, true) then
        return
    end
    note("kickmsg", tostring(messageType), line)
    if blocking then
        note("drop", "remotes", dropSummary())
    end
    flush()
    local wipeOk, wipeErr = pcall(function()
        if type(setthreadidentity) == "function" then
            setthreadidentity(5)
        end
        LogService:ClearOutput()
    end)
    note("wipe", wipeOk and "console cleared" or "failed", wipeOk and "" or tostring(wipeErr))
    flush()
    -- The console records the line after MessageOut returns, so the first
    -- ClearOutput runs too early; a second one after the print removes it.
    task.delay(0.3, function()
        local ok2, err2 = pcall(function()
            if type(setthreadidentity) == "function" then
                setthreadidentity(5)
            end
            LogService:ClearOutput()
        end)
        note("wipe2", ok2 and "console cleared" or "failed", ok2 and "" or tostring(err2))
        flush()
    end)
    if hopAfterKick then
        task.delay(0.5, hopAfterKick)
    end
end)

local hopPath = "atlas1/bypass-hops.txt"

local function readHopCount()
    if type(readfile) ~= "function" or type(isfile) ~= "function" then
        return nil
    end
    if not isfile(hopPath) then
        return 0
    end
    local ok, text = pcall(readfile, hopPath)
    if not ok then
        return nil
    end
    return tonumber(text) or 0
end

local function writeHopCount(value)
    if type(writefile) ~= "function" then
        return
    end
    pcall(writefile, hopPath, tostring(value))
end

local jobsPath = "atlas1/bypass-jobs.txt"

local function readJobsCache()
    if type(readfile) ~= "function" or type(isfile) ~= "function" or not isfile(jobsPath) then
        return nil
    end
    local ok, text = pcall(readfile, jobsPath)
    if not ok or type(text) ~= "string" then
        return nil
    end
    local jobs = {}
    for id in text:gmatch("[%w%-]+") do
        if #id >= 16 then
            jobs[#jobs + 1] = id
        end
    end
    if #jobs == 0 then
        return nil
    end
    return jobs
end

local function writeJobsCache(jobs)
    if type(writefile) ~= "function" then
        return
    end
    pcall(writefile, jobsPath, table.concat(jobs, "\n"))
end

local function fetchJobs()
    local jobs = {}
    local okList, body = pcall(function()
        return game:HttpGet(string.format("https://games.roblox.com/v1/games/%d/servers/Public?sortOrder=Asc&limit=100", CONFIG.PLACE_ID))
    end)
    if okList and type(body) == "string" then
        local okDecode, data = pcall(function()
            return game:GetService("HttpService"):JSONDecode(body)
        end)
        if okDecode and type(data) == "table" and type(data.data) == "table" then
            for _, server in ipairs(data.data) do
                if type(server.id) == "string" then
                    jobs[#jobs + 1] = server.id
                end
            end
        end
    end
    if #jobs > 0 then
        writeJobsCache(jobs)
    end
    return jobs
end

local function pickTarget(jobs)
    local candidates = {}
    for _, id in ipairs(jobs) do
        if id ~= game.JobId then
            candidates[#candidates + 1] = id
        end
    end
    if #candidates == 0 then
        return nil
    end
    return candidates[math.random(1, #candidates)]
end

if CONFIG.HOP > 0 then
    local done = readHopCount()
    if done == nil then
        note("hop", "disabled", "readfile/isfile missing; hop counter unavailable")
        flush()
    elseif done >= CONFIG.HOP then
        note("hop", "limit", string.format("already hopped %d of %d; raise HOP or delete %s", done, CONFIG.HOP, hopPath))
        flush()
    else
        -- The ban kick lands about 1.6 s after this script starts, so the hop
        -- itself is one call: the server list is warmed now and read from the
        -- cache when the timer fires.
        task.spawn(function()
            if not readJobsCache() then
                fetchJobs()
            end
        end)
        task.delay(CONFIG.HOP_DELAY, function()
            if not running then
                return
            end
            writeHopCount(done + 1)
            if type(queue_on_teleport) == "function" then
                pcall(queue_on_teleport, string.format('loadstring(readfile("%s"))()', CONFIG.SCRIPT_PATH))
            else
                note("hop", "queue", "queue_on_teleport is missing; the script will not re-run after the hop")
            end
            local ok, result = pcall(function()
                local jobs = readJobsCache() or fetchJobs()
                local target = pickTarget(jobs)
                if not target then
                    return nil
                end
                game:GetService("TeleportService"):TeleportToPlaceInstance(CONFIG.PLACE_ID, target, player)
                return target
            end)
            if ok and result then
                note("hop", "sent", "target=" .. tostring(result))
            elseif ok then
                note("hop", "no-target", "public server list empty or only this server")
            else
                note("hop", "failed", tostring(result))
            end
            flush()
        end)
    end
end

-- After a kick the client stays alive for about 38 s (HiveComboKnown keeps
-- firing into the dead connection). If the teleport service still honours a
-- request from that state, this turns HOP into a loop over servers without a
-- manual rejoin.
hopAfterKick = function()
    if CONFIG.HOP <= 0 then
        return
    end
    local done = readHopCount()
    if done == nil or done >= CONFIG.HOP then
        note("hop", "after kick", "hop limit reached")
        flush()
        return
    end
    writeHopCount(done + 1)
    if type(queue_on_teleport) == "function" then
        pcall(queue_on_teleport, string.format('loadstring(readfile("%s"))()', CONFIG.SCRIPT_PATH))
    end
    local ok, result = pcall(function()
        local target = pickTarget(readJobsCache() or fetchJobs())
        if not target then
            return nil
        end
        game:GetService("TeleportService"):TeleportToPlaceInstance(CONFIG.PLACE_ID, target, player)
        return target
    end)
    if ok and result then
        note("hop", "after kick", "target=" .. tostring(result))
    elseif ok then
        note("hop", "after kick", "no-target")
    else
        note("hop", "after kick failed", tostring(result))
    end
    flush()
end

connections[#connections + 1] = player.CharacterAdded:Connect(function(character)
    note("spawn", "CharacterAdded", character:GetFullName())
    flush()
end)

connections[#connections + 1] = player.AncestryChanged:Connect(function(_, parent)
    if parent == nil and running then
        note("bye", "AncestryChanged", nil)
        flush()
    end
end)

task.spawn(function()
    while running do
        task.wait(1)
        flush()
    end
end)

local function stop()
    if not running then
        return
    end
    running = false
    blocking = false
    note("stop", nil, "attempt stopped")
    for _, connection in ipairs(connections) do
        pcall(function()
            connection:Disconnect()
        end)
    end
    for _, restore in ipairs(restores) do
        pcall(restore)
    end
    flush()
    getgenv().bypassAttempt = nil
end

getgenv().bypassAttempt = { stop = stop, path = outPath }
note("run", "ready", outPath)
flush()
