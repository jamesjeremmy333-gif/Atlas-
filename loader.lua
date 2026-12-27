-- Atlas loader. atlas1.2.lua (legit build) is pinned to one commit and
-- checked when crypt exists. Bump PIN_COMMIT and PIN_SHA256 together with the
-- Rejoin queue URL in atlas1.2.lua after a legit push.
local PIN_COMMIT = "fc3e60c69b9d6d4d42e458ed0f0036c414386963"
local PIN_SHA256 = "b0d6b96495a2803e31e2bf21d49d72602c0a0a29420bb752e3c4f71fd902ed87"

local url = "https://raw.githubusercontent.com/jamesjeremmy333-gif/Atlas-/" .. PIN_COMMIT .. "/atlas1.2.lua"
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
			warn("Atlas loader: atlas1.2.lua hash mismatch")
			return
		end
	end
end

local fn = loadstring(src)
if fn then
	pcall(fn)
end
