export interface UiTabSpec {
  slot: number;
  name: string;
  note?: string;
  folders: string[];
}

// Directly from docs/UI_LAYOUT.md
export const ATLAS_UI_TABS: UiTabSpec[] = [
  { slot: 1, name: 'Home', folders: ['Home', 'Next Step', 'Server'] },
  {
    slot: 2,
    name: 'Progress',
    note: 'Replaces Goals, Auto Progress & Session Info',
    folders: [
      'Overview',
      'Equipment Goals',
      'Materials & Sources',
      'Collection',
      'Route',
      'Session gains',
      'Task Flow',
      'Craft Calculator',
      'Node Details',
      'Progress Settings',
      'History',
      'Progress Diagnostics',
    ],
  },
  { slot: 3, name: 'Hive', folders: ['Hive Viewer', 'Hive Composition'] },
  {
    slot: 4,
    name: 'Farming',
    folders: [
      'Farm Loop',
      'Tokens & Boosts',
      'Convert',
      'Guiding Star',
      'Sprouts',
      'Face Planters',
      'Puffshrooms',
      'Follow Player',
      'Auto Badges',
      'Boost Assist',
    ],
  },
  {
    slot: 5,
    name: 'Combat',
    folders: [
      'Combat',
      'Mob ESP',
      'Monster Filters',
      'Boss Timers',
      'Boss Fights',
      'Vicious Bee',
      'Windy Bee',
      'Coconut Crab',
      'Mondo Chick',
      'Ant Challenge',
      'Stump Snail',
    ],
  },
  {
    slot: 6,
    name: 'Quests',
    folders: ['Quests', 'Quest Filters', 'Main Quests', 'Repeatable Quests', 'Bee Feeding'],
  },
  {
    slot: 7,
    name: 'Planters & Nectar',
    folders: [
      'Planters',
      'Planter <name>',
      'Automatic Nectar',
      'Nectar Status',
      'Cycle <n>',
      'Monthly Rewards',
    ],
  },
  {
    slot: 8,
    name: 'Toys',
    folders: [
      'Toys',
      'Map Loot',
      'Blender',
      'Miscellaneous',
      'Boosters',
      'Beesmas',
      'Gummy Beacon',
      'Dispensers',
      'Memory Match',
      'Wind Shrine',
      'Auto Buy Materials',
      'Stickers',
      'Dapper Shop',
      'Nectar Condenser',
      'Auto Moon Amulet',
      'Auto Star Amulet',
      'Hive Automation',
    ],
  },
  {
    slot: 9,
    name: 'Robo Bear',
    folders: ['Challenge', 'RBC Toys', 'RBC Quests', 'Upgrades', 'Equipment', 'Amulet'],
  },
  {
    slot: 10,
    name: 'Integrations',
    note: 'Dashboard removed in Legit Build',
    folders: ['Webhook', 'Events', 'Graphs'],
  },
  {
    slot: 11,
    name: 'Settings',
    note: 'Debug tab & Experimental removed',
    folders: ['Movement', 'Interface', 'Advanced', 'Performance', 'Presets', 'Credits'],
  },
];

export const REPLICATED_VS_EXECUTOR = [
  {
    area: 'Auto Progress 2.0 & Task Flow',
    status: 'Replicated',
    detail: 'All 13 branches, 10 gear tracks, BLUE_ORDER sorting, 5 views (Flow, Goal, Tree, Timeline, Compact), filtering, cycle check, local history, and diagnostics.',
  },
  {
    area: 'Sprite Sheet Icons (goals-v1.png)',
    status: 'Replicated',
    detail: 'Uses the repository’s real 42-icon 64x64 sprite sheet for gear and crafting items.',
  },
  {
    area: 'Materials & Planter Drops Index',
    status: 'Replicated',
    detail: 'All 53 item keys, 32 confirmed planter special drops with field chains/cooldowns, 7 unverified items, and 13 planter multipliers.',
  },
  {
    area: 'BSS Mechanics Calculators',
    status: 'Replicated',
    detail: 'Verified wiki formulas for nectar scaling, probabilities, honey/instant conversion, bond treat costs, and Blender batching.',
  },
  {
    area: 'In-Game Live Stat Reading',
    status: 'Executor Only',
    detail: 'Requires Roblox ClientStatCache, BuffTile, ItemPackages.GetCost, and debug.getupvalue inside an executor (identity 8+). Replaced here with editable local snapshots.',
  },
  {
    area: 'Automation / Pathing / Combat',
    status: 'Executor Only',
    detail: 'Auto-farming, planter harvesting, boss fights, Hidden Stickers walking, Discord webhooks, and teleport rejoin require the Roblox game client.',
  },
];

export const LEGIT_BUILD_CHANGES = [
  { component: 'Walk speed & tween flight', before: 'Humanoid.WalkSpeed writes, AlignPosition/AlignOrientation (v131), BodyGyro', after: 'Removed. Standard walk path (v132/v133) with in-game cannon, jumps, and glider.' },
  { component: 'Experimental / detected toggles', before: 'Fast shower/coconut/combo tween, Teleport To Rares, Fast Tween Rares', after: 'Removed along with t12.detected and Settings -> Experimental.' },
  { component: 'Roll Double Passive hook', before: 'Auto-confirmed 500B honey double passive prompt', after: 'Removed. Normal game dialog decides.' },
  { component: 'Dashboard telemetry', before: 'api.gumtune.net logs, inventory/hive/sticker uploads, WSS remote control', after: 'UI, defaults, and callers removed. Opt-in Discord webhook remains disabled by default.' },
  { component: 'Security cleanup (commit fa1b38b)', before: 'userIdFlags/t25 gates, AncientHUB loadstring, os.time kick, Eviction tail block, ws://88.99.190.15:8080', after: 'Removed from atlas1.2.lua and main.lua. loader.lua pins atlas1.2.lua with SHA-256 check.' },
];
