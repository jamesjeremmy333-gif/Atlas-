-- tools/kick_probe.lua
-- Diagnostic probe for "This account has been banned for exploiting."
-- (Roblox Error Code 267 = a ban issued by the experience itself).
--
-- Run it by hand before the automation script, in the same executor:
--   loadstring(readfile("tools/kick_probe.lua"))()
-- Stop it early with: getgenv().kickProbe.stop()
--
-- Output: atlas1/probe-<userId>-<unix>.jsonl, one JSON object per line:
--   k = "start"  session header (place, job, user, executor)
--   k = "call"   client -> server remote (FireServer / InvokeServer) + args
--   k = "pos"    character sample: position, speed since last sample, WalkSpeed
--   k = "log"    developer console line (n = Output / Info / Warning / Error)
--   k = "kick"   console line that mentions kick / ban / exploit
--   k = "bye"    PlayerRemoving / AncestryChanged
--   k = "stop"   probe stopped by the caller
--   k = "cap"    log size limit reached, recording stopped
-- Lines flush every second and immediately on a kick line: a server kick
-- ends the executor process and takes any unflushed buffer with it.

if type(getgenv) ~= "function" then
    return warn("kick_probe: getgenv is missing; this is not an executor")
end

local previous = getgenv().kickProbe
if previous and previous.stop then
    previous.stop()
end

local Players = game:GetService("Players")
local LogService = game:GetService("LogService")
local RunService = game:GetService("RunService")
local player = Players.LocalPlayer
if not player then
    return warn("kick_probe: LocalPlayer is missing")
end

if type(writefile) ~= "function" then
    return warn("kick_probe: writefile is missing; nothing can be recorded")
end

local outDir = "atlas1"
local outPath = string.format("%s/probe-%d-%d.jsonl", outDir, player.UserId, os.time())
local append = type(appendfile) == "function" and appendfile or nil
if type(isfolder) == "function" and type(makefolder) == "function" and not isfolder(outDir) then
    pcall(makefolder, outDir)
end

local SAMPLE_SECONDS = 0.25
local MAX_BYTES = 4 * 1024 * 1024
local started = os.clock()

local pending = {}
local totalBytes = 0
local capped = false
local writeWarned = false
local stored = ""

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

local function describe(value, depth)
    depth = depth or 0
    local kind = type(value)
    if kind == "nil" or kind == "boolean" then
        return tostring(value)
    end
    if kind == "number" then
        return string.format("%.3f", value)
    end
    if kind == "string" then
        return '"' .. clip(value, 80) .. '"'
    end
    if typeof(value) == "Instance" then
        return clip(value:GetFullName(), 120)
    end
    if kind == "table" then
        if depth >= 2 then
            return "{...}"
        end
        local parts = {}
        local count = 0
        for key, item in pairs(value) do
            count = count + 1
            if count > 12 then
                parts[#parts + 1] = "..."
                break
            end
            parts[#parts + 1] = describe(key, depth + 1) .. " = " .. describe(item, depth + 1)
        end
        return "{" .. table.concat(parts, ", ") .. "}"
    end
    return clip(tostring(value), 60)
end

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

local fileReady = fileExists(outPath)
if fileReady and type(readfile) == "function" then
    local ok, text = pcall(readfile, outPath)
    if ok and type(text) == "string" then
        stored = text
    end
end

-- appendfile in some executors refuses a missing file ("file does not exist").
-- The first flush creates the file with writefile, later flushes append; a
-- failed append rewrites the whole log from stored. stored stays under
-- MAX_BYTES because note() stops recording at the cap.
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
        warn("kick_probe: write failed: " .. tostring(err))
    end
end

local function note(kind, name, detail)
    if capped then
        return
    end
    local fields = { string.format('"t":%.3f', os.clock() - started), '"k":' .. quote(kind) }
    if name then
        fields[#fields + 1] = '"n":' .. quote(name)
    end
    if detail then
        fields[#fields + 1] = '"d":' .. quote(detail)
    end
    local line = "{" .. table.concat(fields, ",") .. "}"
    totalBytes = totalBytes + #line + 1
    if totalBytes > MAX_BYTES then
        capped = true
        pending[#pending + 1] = string.format('{"t":%.3f,"k":"cap","d":"log limit reached, recording stopped"}', os.clock() - started)
        flush()
        return
    end
    pending[#pending + 1] = line
    if #pending >= 200 then
        flush()
    end
end

local executorName = "unknown"
if type(identifyexecutor) == "function" then
    local ok, name = pcall(identifyexecutor)
    if ok and type(name) == "string" then
        executorName = name
    end
end
note("start", nil, string.format("place=%s job=%s user=%d executor=%s char=%s",
    tostring(game.PlaceId), tostring(game.JobId), player.UserId, executorName,
    player.Character and "yes" or "no"))
flush()

local connections = {}
local restores = {}
local running = true

-- Outgoing remote calls. namecall covers FireServer / InvokeServer for every
-- RemoteEvent / RemoteFunction the game or the script touches, in the order
-- the server receives them.
if type(hookmetamethod) == "function" and type(getnamecallmethod) == "function" then
    local original
    original = hookmetamethod(game, "__namecall", function(self, ...)
        local method = getnamecallmethod()
        if (method == "FireServer" or method == "InvokeServer") and typeof(self) == "Instance" then
            local arguments = "arg error"
            local ok, text = pcall(function(...)
                local count = select("#", ...)
                local parts = {}
                for index = 1, math.min(count, 8) do
                    parts[#parts + 1] = describe(select(index, ...))
                end
                if count > 8 then
                    parts[#parts + 1] = string.format("(+%d more)", count - 8)
                end
                return table.concat(parts, ", ")
            end, ...)
            if ok then
                arguments = text
            end
            note("call", method .. " " .. self:GetFullName(), arguments)
        end
        return original(self, ...)
    end)
    if type(original) == "function" then
        restores[#restores + 1] = function()
            hookmetamethod(game, "__namecall", original)
        end
        note("hook", "namecall", "installed")
        flush()
    else
        note("warn", "hooks", "hookmetamethod did not return the original function")
        flush()
    end
else
    note("warn", "hooks", "hookmetamethod or getnamecallmethod is missing; outgoing remotes are not recorded")
    flush()
end

local lastPosition, lastSample = nil, os.clock()

local function sample()
    local now = os.clock()
    local character = player.Character
    local root = character and character:FindFirstChild("HumanoidRootPart")
    local humanoid = character and character:FindFirstChildOfClass("Humanoid")
    if not root then
        note("pos", nil, string.format("no character yet (t=%.2f)", now - started))
        lastPosition, lastSample = nil, now
        return
    end
    local position = root.Position
    local dt = now - lastSample
    local speed = 0
    if lastPosition and dt > 0 then
        speed = (position - lastPosition).Magnitude / dt
    end
    note("pos", nil, string.format("x=%.1f y=%.1f z=%.1f v=%.0f ws=%.0f state=%s",
        position.X, position.Y, position.Z, speed,
        humanoid and humanoid.WalkSpeed or -1,
        humanoid and humanoid:GetState().Name or "nil"))
    lastPosition, lastSample = position, now
end

local sampleAcc = 0
connections[#connections + 1] = RunService.Heartbeat:Connect(function(dt)
    if not running then
        return
    end
    sampleAcc = sampleAcc + dt
    if sampleAcc >= SAMPLE_SECONDS then
        sampleAcc = 0
        sample()
    end
end)

connections[#connections + 1] = LogService.MessageOut:Connect(function(line, messageType)
    local kind = tostring(messageType)
    local lower = string.lower(line)
    if string.find(lower, "kick", 1, true) or string.find(lower, "banned", 1, true) or string.find(lower, "exploit", 1, true) then
        note("kick", kind, line)
        flush()
    else
        note("log", kind, line)
    end
end)

-- Track the spawn moment: a long gap between "start" and "spawn" means the
-- client sat on the loading screen, not that the server kicked it.
connections[#connections + 1] = player.CharacterAdded:Connect(function(character)
    note("spawn", "CharacterAdded", character:GetFullName())
    flush()
end)

connections[#connections + 1] = Players.PlayerRemoving:Connect(function(who)
    if who == player then
        note("bye", "PlayerRemoving", nil)
        flush()
    end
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
    note("stop", nil, "probe stopped")
    for _, connection in ipairs(connections) do
        pcall(function()
            connection:Disconnect()
        end)
    end
    for _, restore in ipairs(restores) do
        pcall(restore)
    end
    flush()
    getgenv().kickProbe = nil
end

getgenv().kickProbe = { stop = stop, path = outPath }

note("run", "ready", "log file: " .. outPath)
flush()
