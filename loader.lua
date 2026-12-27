-- Atlas loader. atlas1.2.lua (legit build) is pinned to one commit and
-- checked when crypt exists. Bump PIN_COMMIT and PIN_SHA256 together with the
-- Rejoin queue URL in atlas1.2.lua after a legit push.
local PIN_COMMIT = "a0ee3223f8e706e2d3713cbb2a0d011209505756"
local PIN_SHA256 = "3445e00ab44af171409e2e569f75daeec4bdca12ba0dc946122d6c6eba87c9f9"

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
