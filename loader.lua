-- Atlas loader. main.lua is pinned to one commit and checked when crypt exists.
local PIN_COMMIT = "fa1b38b524529cf06306bf2944b3688f331e2b7d"
local PIN_SHA256 = "2974432c2e73468840da1aa56521b79538433b41e7b8bdb0acf132dff7bf5da1"

local url = "https://raw.githubusercontent.com/jamesjeremmy333-gif/Atlas-/" .. PIN_COMMIT .. "/main.lua"
local ok, src = pcall(function()
	return game:HttpGet(url)
end)
if not ok or type(src) ~= "string" or src == "" then
	return
end

if type(crypt) == "table" and type(crypt.hash) == "function" then
	local okHash, digest = pcall(crypt.hash, "sha256", src)
	if okHash and type(digest) == "string" and #digest == 64 and string.match(digest, "^%x+$") then
		if string.lower(digest) ~= PIN_SHA256 then
			warn("Atlas loader: main.lua hash mismatch")
			return
		end
	end
end

local fn = loadstring(src)
if fn then
	pcall(fn)
end
