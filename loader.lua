-- Atlas loader. atlas1.2.lua (legit build) is pinned to one commit and
-- checked when crypt exists. Bump PIN_COMMIT and PIN_SHA256 together with the
-- Rejoin queue URL in atlas1.2.lua after a legit push.
local PIN_COMMIT = "79e4ba5518968522c4e2d2a1223ea41ed0174ab2"
local PIN_SHA256 = "dd1b648a906c80462dca8c38a4664b150586a0eae658d9ec8c75ca9a6401dfc2"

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
