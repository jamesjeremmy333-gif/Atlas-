"""Create the standalone mobile script from Atlas 1.2."""
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = (root / "atlas1.2.lua").read_text()
for old, new in [
    ("if busy or elapsed < 0.5", "if busy or elapsed < 1"),
    ("now - lastBuild < 2.5", "now - lastBuild < 5"),
    ("if acc < 0.5 then", "if acc < 1 then"),
    ('t10:Add("attackESP", RunService.Heartbeat:Connect(function()',
     'local nextESP = 0\n\t\t\tt10:Add("attackESP", RunService.Heartbeat:Connect(function()'),
    ("if not enabled then return end",
     "if not enabled or os.clock() < nextESP then return end\n\t\t\t\tnextESP = os.clock() + 0.1"),
    ("Atlas-/refs/heads/main/atlas1.2.lua", "ChangeMyMind/refs/heads/main/atlas1.2.mobile.lua"),
]:
    if source.count(old) != 1:
        raise ValueError(old)
    source = source.replace(old, new)
(root / "atlas1.2.mobile.lua").write_text("-- Mobile build from tools/build_mobile.py\n" + source)
