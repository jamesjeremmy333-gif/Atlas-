# Ban diagnostics (Error 267)

Workflow for "This account has been banned for exploiting." in Bee Swarm
Simulator. Tools: RemoteSpy and Dex++ in the executor, `tools/kick_probe.lua`,
`tools/kick_bypass_attempt.lua`.

## What is already known

- Error 267 is a ban issued by the experience, not by Roblox. The account and
  other games are unaffected.
- The kick lands 2-3 s after join, before any play. The `UserId` is on a list
  the server checks at `PlayerAdded`; nothing in that session is detected.
- The console line is engine output: `Server Kick Message: <text>; Metadata:
  <engine data>`. Empty metadata means the game gave no reason. The client
  cannot suppress the kick; `LogService:ClearOutput` can only wipe the line.
- The `BeeSparkles` / `BeeBuffSparkles` storm at 23:46:03 is the disconnect
  tearing the client's remote queue. Symptom, not cause.
- `main.lua` and `atlas1.2.lua` currently fire no remote from the removed tail
  block (`docs/SECURITY_AUDIT.md`, `docs/LEGIT_BUILD.md`). A ban on the account
  predates the current build unless the account ran something else.
- `tools/kick_bypass_attempt.lua` on the banned account (job `c790d328`): kick
  at 1.654 s with `blocked=0` — the client sent no remote before the kick. The
  decision is server-side and independent of client traffic. No `kick_client`
  line: no client-side Kick leg. `wipe` reports `console cleared` and the line
  still shows.
- Job `9f089bbb`: `RuneEvent` was blocked before the kick
  (`blocked=1 [FireServer ReplicatedStorage.Events.RuneEvent x1]`) and the
  kick still came at 1.950 s. That remote is not the trigger.
- Job `d6026187`: no kick for 4.478 s; the session ended by `AncestryChanged`
  (client left). First server that did not kick. Needs a rejoin and a longer
  wait to tell a cached ban list from a slow check.
- The `t` clock is the injection clock, not the join clock. Job `365b450c`
  (twice): `kickmsg` at 0.029 s and 0.364 s after start, because the script
  ran after the kick line had already been delivered. Join-to-kick stays about
  2-3 s.
- After a kick the client stays alive 38-200 s (`bye AncestryChanged` at 39.5 s,
  199.7 s, 47.3 s in different sessions). That window is what `hopAfterKick`
  uses: 0.5 s after the kick line.
- On the banned account the game's own client modules fail on load:
  `ServerSide is not a valid member of RemoteFunction
  "ReplicatedStorage.Events.RetrievePlayerStats"` through `ClientStatCache`
  line 78 and `MusicPlayer` line 24, then `MusicInit` line 2 fails; `ScreenInfo`
  hits `AbsoluteSize` on `PlayerGui`. The client then stays alive about 38 s
  after the kick and fires `HiveComboKnown` into the dead connection.

## Accounts

- Account A: the banned one. Bypass tests only.
- Account B: a clean account for reference traffic. Do not link A and B: no
  trades, friends, groups, or joins in the same server.

## Step 1. Vanilla reference (account B, no Atlas)

1. Inject the executor, load RemoteSpy, wait for its window.
2. Join BSS and play 5-10 minutes normally: walk fields, collect, convert, no
   automation.
3. Export the log as `remote-vanilla.txt`. Record the join time.

Check: the file holds the join burst (what a stock client fires right after
`CharacterAdded`) and the gameplay pattern. This is the baseline.

## Step 2. Atlas run (account B)

1. Inject, load RemoteSpy, then `loadstring(readfile("tools/kick_probe.lua"))()`,
   then the current `atlas1.2.lua`.
2. Play the same 5-10 minutes with the same features enabled.
3. Export `remote-atlas.txt`; the probe log is `atlas1/probe-<B>-<unix>.jsonl`.

## Step 3. Diff

1. List every remote name that appears in `remote-atlas.txt` and not in
   `remote-vanilla.txt`. These are calls the server sees beyond a stock client.
2. For shared remotes compare argument shape and rate. Wrong arguments and
   bursts of the same call are stronger signals than a new remote.
3. Use the RemoteSpy caller trace: a remote fired before the server's matching
   offer (accept, purchase, discard, collect) is an out-of-sequence call.
4. Verdict: this diff is the candidate list for the flag.

## Step 4. Dex++ pass (account B)

1. Open `ReplicatedStorage.Events` and every other remote container
   (`ToyEvent`, `ItemPackageEvent`, `PlanterModelCollect`, ...). Write down all
   children.
2. Cross out every remote that appears in `remote-vanilla.txt`. The game itself
   uses those.
3. What remains and never fires in vanilla is a trap candidate. If Atlas or an
   earlier build fired one of them, that alone can be the flag.
4. Search client scripts (`PlayerGui`, `ReplicatedStorage`, `StarterPlayer`)
   for LocalScripts named anti, cheat, detect, guard. Decompile and search for
   `:FireServer(`, `Kick`, `UserId`, `isfunctionhooked`, `getfenv`. Every
   client-side report path and its remote name goes on the candidate list.
5. Check whether a client script connects `Events.BeeSparkles.OnClientEvent`.
   If it is missing in the script listing, the drops are the disconnect; if it
   exists and never fires, Atlas or an earlier script disabled it.

Known hook checks in the game (`docs/PROJECT_CONTEXT.md:378-380`): `os.time`,
`os.date`, `ClientStatCache.Get`, `updateAppearance`, `setBeequipFile`,
`description`, `Spawn`. Our tools hook nothing there; they hook `__namecall`.

## Step 5. Bypass tests on account A

Done:

- Experiment 2, `BLOCK_SECONDS = 8`, `BLOCK_ONLY = {}` (job `c790d328`):
  `kickmsg` at 1.654 s, `drop` = `blocked=0 []`. The client sent nothing
  before the kick; the handshake is not part of the ban path.
- Experiment 1: no `kick_client` line; the kick is not issued through client
  Lua.
- Console wipe: `wipe` and `wipe2` both report `console cleared` and the
  console keeps every line (screenshot 00:37:01-00:37:12). `ClearOutput` under
  identity 5 does not clear the developer console; the line cannot be hidden.

Open:

- Experiment 3, `HOP = 5`. `HOP_DELAY` defaults to 0.3 s; the public server
  list is cached in `atlas1/bypass-jobs.txt` and warmed at start. The hop has
  to go out before the kick at about 1.6 s. `hopAfterKick` also requests a
  teleport 0.5 s after a kick line, if the teleport service honours it from a
  disconnected client; both paths count against the same `HOP` limit.
  `CONFIG.PLACE_ID` (1537690962) is the hop target and the place the list is
  fetched for, so the cache can be warmed from any experience before joining
  BSS. Hop count is kept in `atlas1/bypass-hops.txt`; delete it to reset.
- Rejoin job `d6026187` (or the next server that does not kick) and wait 20-30
  s instead of leaving at 4 s: `spawn` with no `kickmsg` means the ban list is
  per server start.
  - any server where the account lives past 10 s: the ban list is cached per
    server start; camp that server.
  - every hop kicks at about 1.6 s: the list is checked per join; hopping is
    dead.

If experiment 3 is negative, no client-side lever remains.

## Reading the log

- `kickmsg`: exact server text. `wipe`: `console cleared` or `failed`.
- `kick_client`: a client-side Kick was dropped.
- `drop`: which remotes were blocked before the kick and how many.
- `hop`: target server or failure.
- `bye`: the player left (`AncestryChanged`).

## Limits

- A server kick cannot be stopped from the client. Everything above either
  removes the flag from the client side (the diff), hides the line, or tests a
  hole in the game's ban list (hop).
- The ban is keyed to `UserId`. Roblox gives an experience no IP, HWID or
  device id. Alt accounts are not linked by the platform.
- The workflow was not run in game: no Roblox and no Luau on this machine.
