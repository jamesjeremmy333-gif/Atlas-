# Docs

Read what you need. Keep facts current.

## Alternate accounts

[Ultimate Alt Guide](ultimate-alt-guide/README.md) covers progression, Fuzzy,
Tad, Guiding, Mini Guiding, Guiding-Fuzzy and Attack builds. Compare gear,
mutations and amulets, then see the sections on supporting boosts and macro
settings. The [offline edition](ultimate-alt-guide/guide.html) includes the hive layouts.

## Red Hive sources

The primary reference is the [BSGH Red Hive Guide 1.1](red-hive/README.md).
The authors mark it **partially outdated** pending tests and numerical checks.
Use the [illustrated copy](red-hive/guide.html) for hive layouts and table columns.

- For switching, see [Switching Requirements](red-hive/README.md#switching-requirements), then compare starter and endgame builds by beequip slots.
- For boosts, see the [pre-boost checklist](red-hive/README.md#pre-boosting-checklist) and field recommendations.
- For [Red RBC](red-hive/README.md#rbc-guide), check the separate equipment requirements and [Vector-Spam Hive](red-hive/README.md#vector-spam-hive). The authors recommend a fully gifted level 20 hive for consistent round 25 runs, while noting that levels 18–19 can work.
- For Digital Bee, compare [Drive Runs](red-hive/README.md#drive-runs) and [Glitched Drive Runs](red-hive/README.md#glitched-drive-runs).

The [first video](https://www.youtube.com/watch?v=Zq6PInG6-9E) and
[second video](https://www.youtube.com/watch?v=caE9iCgMh4U) remain unreviewed.

## Blue hive and Robo Bear Challenge

- [Way Too In-Depth R25 Blue Guide](blue-r25/README.md) by PineCheese covers the push to round 25. Start with Sample Hives and Gear for preparation. Compare Upgrades with Statistics Regarding Upgrades, then use Actual Rounds and Relevant Mechanics During Rounds for execution. Separate sections cover drive runs, leaderboard attempts and duped tokens.
- [Blue RBC Blessing Boost Guide](blue-rbc-boost/README.md) by Pow477 and Baspas focuses on building a balloon blessing. Sections 3 and 3.1 compare hive setups. Section 4 walks through the boost. Sections 5–7 rank bees, quests and upgrades. For round 10 the authors suggest killing Cogmowers first because frog bubbles may finish the pollen objective during combat.
- [How To Boost As A Blue Hive (Bee Swarm Simulator)](https://www.youtube.com/watch?v=t6j-cgqEMeY) by Term runs 8:13. The introduction at 0:01 identifies mid-to-late-game players as the audience. Only the opening screenshot was available for review.
- [Blue Hive Guide 2.0](blue-hive/README.md) — searchable text and illustrated offline copy.
- [Game](game.md) — primary reference for Bee Swarm Simulator mechanics and terms.

## Project references

- [Libraries](libraries.md) — dependencies and how we use them.
- [Important code](code.md) — entry points, data flow, and tricky decisions.
- [Project context](PROJECT_CONTEXT.md) — repository map, architecture,
  settings, known issues, and checks.
- [Mechanics](mechanics/INDEX.md) — game formulas with confidence tags for
  calculators and analytics.
- [Auto Progress 2.0](AUTO_PROGRESS_V2.md) — tab, settings, views,
  statuses, history and FPS cap.
- [Task Flow architecture](SPIDERFOOT_ARCHITECTURE.md) — scheme cards,
  algorithm toggles, canvas rendering, filters and performance (file keeps
  the old Spiderfoot name for links).
- [Progression graph](PROGRESSION_GRAPH.md) — node ids, branches, status
  rules, edges and stages.
- [PrivateBSS analysis](PRIVATEBSS_ANALYSIS.md) — read-only reference
  audit and what was or was not reused.
- [Auto Progress integration](INTEGRATION_PLAN.md) — edits, line map,
  cross-links, checks and rollback.
- [UI layout](UI_LAYOUT.md) — current tab and folder tree after the
  reorganization, with the old-to-new map.
- [Security audit](SECURITY_AUDIT.md) — static findings: hidden user id
  gate, tail block, network endpoints, destructive actions, remediation.
- [Legit build](LEGIT_BUILD.md) — safe mode: removed speed/tween/physics
  hacks, experimental and dashboard UI, config sanitizer, walk rewrites.
- [Ban diagnostics](BAN_DIAGNOSTICS.md) — Error 267 workflow: RemoteSpy,
  Dex++, `tools/kick_probe.lua`, `tools/kick_bypass_attempt.lua`.

Update the relevant page with each related change. Log the change in
[CHANGELOG.md](../CHANGELOG.md).

`game.md` covers Bee Swarm Simulator mechanics from `ddoc.txt`.
