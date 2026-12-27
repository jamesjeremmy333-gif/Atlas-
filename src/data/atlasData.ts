export type NodeStatus =
  | 'Completed'
  | 'InProgress'
  | 'Available'
  | 'MissingMaterials'
  | 'Locked'
  | 'Unknown'
  | 'Disabled';

export type NodeKind = 'branch' | 'track' | 'goal' | 'material';
export type ViewMode = 'Flow' | 'Goal' | 'Tree' | 'Timeline' | 'Compact';
export type ProfileName = 'Blue' | 'Mixed' | 'Red' | 'White' | 'Custom';

export interface StageDef {
  id: string;
  title: string;
  minBees: number;
}

export interface MilestoneDef {
  title: string;
  bees: number;
}

export const STAGES: StageDef[] = [
  { id: 'early', title: 'Early Game', minBees: 0 },
  { id: 'earlymid', title: 'Early Mid Game', minBees: 5 },
  { id: 'mid', title: 'Mid Game', minBees: 10 },
  { id: 'latemid', title: 'Late Mid Game', minBees: 15 },
  { id: 'earlylate', title: 'Early Late Game', minBees: 25 },
  { id: 'late', title: 'Late Game', minBees: 35 },
  { id: 'end', title: 'End Game', minBees: 40 },
  { id: 'post', title: 'Post End Game', minBees: 50 },
];

export const MILESTONES: MilestoneDef[] = [
  { title: 'First Hive', bees: 1 },
  { title: '10 Bees', bees: 10 },
  { title: '15 Bees', bees: 15 },
  { title: '25 Bees', bees: 25 },
  { title: '35 Bees', bees: 35 },
  { title: '40 Bees', bees: 40 },
  { title: '45 Bees', bees: 45 },
  { title: '50 Bees', bees: 50 },
];

export const TRACK_ORDER = [
  'tools',
  'Container',
  'Hat',
  'Right Shoulder',
  'Left Shoulder',
  'Boots',
  'Belt',
  'sprinklers',
  'gliders',
  'planters',
] as const;

export type TrackKey = (typeof TRACK_ORDER)[number];

export const TRACK_TITLES: Record<TrackKey, string> = {
  tools: 'Collectors',
  Container: 'Backpacks',
  Hat: 'Masks',
  'Right Shoulder': 'Right Guards',
  'Left Shoulder': 'Left Guards',
  Boots: 'Boots',
  Belt: 'Belts',
  sprinklers: 'Sprinklers',
  gliders: 'Gliders',
  planters: 'Planters',
};

// Exact t21.items from atlas1.2.lua:51937-52039
export const GEAR_ITEMS: Record<TrackKey, string[]> = {
  Container: [
    'Pouch',
    'Jar',
    'Backpack',
    'Canister',
    'Mega-Jug',
    'Compressor',
    'Elite Barrel',
    'Port-O-Hive',
    'Blue Port-O-Hive',
    'Red Port-O-Hive',
    'Porcelain Port-O-Hive',
    'Coconut Canister',
  ],
  Hat: [
    'Helmet',
    'Propeller Hat',
    "Beekeeper's Mask",
    'Honey Mask',
    'Fire Mask',
    'Bubble Mask',
    'Gummy Mask',
    'Demon Mask',
    'Diamond Mask',
  ],
  'Left Shoulder': [
    'Bomber Guard',
    'Looker Guard',
    'Red Guard',
    'Elite Red Guard',
    'Riley Guard',
    'Crimson Guard',
  ],
  'Right Shoulder': [
    'Brave Guard',
    'Hasty Guard',
    'Blue Guard',
    'Elite Blue Guard',
    'Bucko Guard',
    'Cobalt Guard',
  ],
  Boots: [
    'Basic Boots',
    'Hiking Boots',
    "Beekeeper's Boots",
    'Coconut Clogs',
    'Gummy Boots',
  ],
  Belt: [
    'Belt Pocket',
    'Belt Bag',
    'Mondo Belt Bag',
    'Honeycomb Belt',
    'Petal Belt',
    'Coconut Belt',
  ],
  tools: [
    'Scooper',
    'Rake',
    'Clippers',
    'Magnet',
    'Vacuum',
    'Super-Scooper',
    'Pulsar',
    'Electro-Magnet',
    'Scissors',
    'Honey Dipper',
    'Bubble Wand',
    'Scythe',
    'Sticker-Seeker',
    'Golden Rake',
    'Spark Staff',
    'Porcelain Dipper',
    'Petal Wand',
    'Tide Popper',
    'Dark Scythe',
    'Gummyballer',
  ],
  sprinklers: [
    'Basic Sprinkler',
    'Silver Soakers',
    'Golden Gushers',
    'Diamond Drenchers',
    'The Supreme Saturator',
  ],
  gliders: ['Parachute', 'Glider'],
  planters: [
    'PlasticPlanter',
    'CandyPlanter',
    'TackyPlanter',
    'PesticidePlanter',
    'Blue ClayPlanter',
    'Red ClayPlanter',
    'Heat-TreatedPlanter',
    'HydroponicPlanter',
    'PetalPlanter',
    'PlentyPlanter',
  ],
};

// Exact ENDGAME_ITEMS from atlas1.2.lua:68318-68321
export const ENDGAME_ITEMS = [
  'Tide Popper',
  'Dark Scythe',
  'Gummyballer',
  'Petal Wand',
  'Coconut Canister',
  'Gummy Boots',
  'Coconut Belt',
  'Petal Belt',
  'Diamond Mask',
  'Gummy Mask',
  'Demon Mask',
  'The Supreme Saturator',
];

// Exact BLUE_ORDER from atlas1.2.lua:68323-68333
export const BLUE_ORDER = [
  'Backpack',
  'Magnet',
  'Canister',
  'Vacuum',
  'Belt Pocket',
  'Basic Boots',
  'Compressor',
  'Super-Scooper',
  'Helmet',
  'Port-O-Hive',
  'Electro-Magnet',
  'Honey Dipper',
  'Propeller Hat',
  'Looker Guard',
  'Brave Guard',
  'Hiking Boots',
  'Belt Bag',
  'Bubble Wand',
  'Basic Sprinkler',
  'PlasticPlanter',
  "Beekeeper's Mask",
  "Beekeeper's Boots",
  'Mondo Belt Bag',
  'Blue Port-O-Hive',
  'Silver Soakers',
  'Elite Blue Guard',
  'CandyPlanter',
  'Glider',
  'Porcelain Dipper',
  'Porcelain Port-O-Hive',
  'Blue ClayPlanter',
  'Red ClayPlanter',
  'Bubble Mask',
  'Cobalt Guard',
  'Golden Gushers',
  'TackyPlanter',
  'Diamond Mask',
  'Petal Belt',
  'Diamond Drenchers',
  'Coconut Canister',
  'PesticidePlanter',
  'Coconut Clogs',
  'Petal Wand',
  'The Supreme Saturator',
  'Tide Popper',
  'HydroponicPlanter',
  'PetalPlanter',
  'Heat-TreatedPlanter',
  'Gummy Boots',
  'Coconut Belt',
  'PlentyPlanter',
];

export const NECTARS = [
  'Comforting',
  'Motivating',
  'Refreshing',
  'Satisfying',
  'Invigorating',
] as const;

export type NectarName = (typeof NECTARS)[number];

export const QUEST_NPCS = [
  'Black Bear',
  'Brown Bear',
  'Mother Bear',
  'Science Bear',
  'Panda Bear',
  'Polar Bear',
  'Spirit Bear',
  'Bucko Bee',
  'Riley Bee',
  'Bee Bear',
  'Gummy Bear',
  'Dapper Bear',
  'Stick Bug',
  'Honey Bee',
];

export const GATE_NAMES = ['RedHQ', 'BlueHQ', 'DapperShop', 'BadgeGuild', 'AceRoom'] as const;
export type GateName = (typeof GATE_NAMES)[number];

// Exact blender recipe names from docs/mechanics/crafting.md
export const BLENDER_RECIPES = [
  'RedExtract',
  'BlueExtract',
  'Enzymes',
  'Oil',
  'Glue',
  'TropicalDrink',
  'Gumdrops',
  'MoonCharm',
  'Glitter',
  'StarJelly',
  'PurplePotion',
  'SoftWax',
  'HardWax',
  'SwirledWax',
  'CausticWax',
  'FieldDice',
  'SmoothDice',
  'LoadedDice',
  'SuperSmoothie',
  'Turpentine',
];

export const AMULET_NAMES = [
  'Star Amulet',
  'Moon Amulet',
  'King Beetle Amulet',
  'Ant Amulet',
  'Stick Bug Amulet',
  'Shell Amulet',
  'Cog Amulet',
];

export const STATUS_LIST: Array<'All' | NodeStatus> = [
  'All',
  'Completed',
  'InProgress',
  'Available',
  'MissingMaterials',
  'Locked',
  'Unknown',
];

export const VIEW_LIST: ViewMode[] = ['Flow', 'Goal', 'Tree', 'Timeline', 'Compact'];
export const PROFILE_LIST: ProfileName[] = ['Blue', 'Mixed', 'Red', 'White', 'Custom'];

export const STATUS_META: Record<
  NodeStatus,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  Completed: {
    label: 'Completed',
    color: 'text-emerald-300',
    bg: 'bg-emerald-500/12',
    border: 'border-emerald-500/35',
    dot: 'bg-emerald-400',
  },
  InProgress: {
    label: 'In Progress',
    color: 'text-sky-300',
    bg: 'bg-sky-500/12',
    border: 'border-sky-500/35',
    dot: 'bg-sky-400',
  },
  Available: {
    label: 'Available',
    color: 'text-amber-300',
    bg: 'bg-amber-500/12',
    border: 'border-amber-500/35',
    dot: 'bg-amber-400',
  },
  MissingMaterials: {
    label: 'Missing Materials',
    color: 'text-orange-300',
    bg: 'bg-orange-500/12',
    border: 'border-orange-500/35',
    dot: 'bg-orange-400',
  },
  Locked: {
    label: 'Locked',
    color: 'text-rose-300',
    bg: 'bg-rose-500/12',
    border: 'border-rose-500/35',
    dot: 'bg-rose-400',
  },
  Unknown: {
    label: 'Unknown',
    color: 'text-slate-300',
    bg: 'bg-slate-500/12',
    border: 'border-slate-500/30',
    dot: 'bg-slate-400',
  },
  Disabled: {
    label: 'Disabled',
    color: 'text-zinc-400',
    bg: 'bg-zinc-600/15',
    border: 'border-zinc-600/30',
    dot: 'bg-zinc-500',
  },
};

// Exact tile order of assets/goals-v1.png (7 cols × 6 rows, 64px tiles) from atlas1.2.lua:64535-64544
export const SPRITE_KEYS = [
  'Blue ClayPlanter',
  'BlueExtract',
  'CandyPlanter',
  'CausticWax',
  'Cobalt Guard',
  'Coconut Belt',
  'Coconut Canister',
  'Coconut Clogs',
  'Crimson Guard',
  'Dark Scythe',
  'Demon Mask',
  'Diamond Mask',
  'Enzymes',
  'FieldDice',
  'Glitter',
  'Glue',
  'Gummy Boots',
  'Gummy Mask',
  'Gummyballer',
  'HardWax',
  'Heat-TreatedPlanter',
  'Honeycomb Belt',
  'HydroponicPlanter',
  'LoadedDice',
  'Oil',
  'PesticidePlanter',
  'Petal Belt',
  'PetalPlanter',
  'Petal Wand',
  'PlasticPlanter',
  'PurplePotion',
  'Red ClayPlanter',
  'RedExtract',
  'SmoothDice',
  'SoftWax',
  'SuperSmoothie',
  'SwirledWax',
  'TackyPlanter',
  'PlentyPlanter',
  'Tide Popper',
  'TropicalDrink',
  'Turpentine',
] as const;

export const SPRITE_POSITIONS: Record<string, { col: number; row: number }> = Object.fromEntries(
  SPRITE_KEYS.map((key, index) => [key, { col: index % 7, row: Math.floor(index / 7) }])
);

export function formatShortNumber(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const units: Array<[number, string]> = [
    [1e30, 'N'],
    [1e27, 'O'],
    [1e24, 'Sp'],
    [1e21, 'Sx'],
    [1e18, 'Qn'],
    [1e15, 'Qd'],
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'k'],
  ];
  for (const [threshold, suffix] of units) {
    if (abs >= threshold) {
      return `${(value / threshold).toFixed(2).replace(/\.?0+$/, '')}${suffix}`;
    }
  }
  return Math.round(value).toLocaleString();
}
