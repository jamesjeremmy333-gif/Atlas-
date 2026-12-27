import {
  AMULET_NAMES,
  BLENDER_RECIPES,
  BLUE_ORDER,
  ENDGAME_ITEMS,
  GATE_NAMES,
  GEAR_ITEMS,
  GateName,
  MILESTONES,
  NECTARS,
  NectarName,
  NodeKind,
  NodeStatus,
  ProfileName,
  QUEST_NPCS,
  STAGES,
  StageDef,
  TRACK_ORDER,
  TRACK_TITLES,
} from '../data/atlasData';
import { MATERIAL_SOURCES } from '../data/materialsData';

export interface PlayerSnapshot {
  bees: number | null;
  slots: number | null;
  avgLevel: number | null;
  gifted: number | null;
  mythic: number | null;
  event: number | null;
  honey: number | null;
  badgeTotal: number | null;
  ownedGear: string[];
  materials: Record<string, number | null>;
  crafted: Record<string, number | null>;
  amulets: string[];
  nectar: Record<NectarName, number | null>;
  gates: Record<GateName, boolean | null>;
}

export interface ProgressSettings {
  profile: ProfileName;
  view: 'Flow' | 'Goal' | 'Tree' | 'Timeline' | 'Compact';
  showLocked: boolean;
  showUnknown: boolean;
  statusFilter: 'All' | NodeStatus;
  search: string;
  history: boolean;
  historyLimit: number;
  customItems: string[];
}

export interface HistoryEntry {
  t: number;
  text: string;
}

export interface GraphNode {
  id: string;
  title: string;
  kind: NodeKind;
  category: string;
  status: NodeStatus;
  progress: number;
  done: number;
  total: number;
  desc: string;
  deps: string[];
  children: string[];
  parent: string | null;
  spriteKey?: string;
}

export interface ProgressModel {
  nodes: Record<string, GraphNode>;
  order: string[];
  branches: string[];
  cycles: string[];
  done: number;
  total: number;
  overall: number;
  stage: StageDef;
  nextGear: GraphNode | null;
  buildMs: number;
}

export const DEFAULT_SETTINGS: ProgressSettings = {
  profile: 'Blue',
  view: 'Flow',
  showLocked: true,
  showUnknown: true,
  statusFilter: 'All',
  search: '',
  history: true,
  historyLimit: 30,
  customItems: [],
};

// Realistic editable starter snapshot (clearly flagged as local snapshot, not live game data)
export const DEFAULT_SNAPSHOT: PlayerSnapshot = {
  bees: 32,
  slots: 35,
  avgLevel: 10.5,
  gifted: 18,
  mythic: 2,
  event: 5,
  honey: 2450000000,
  badgeTotal: 42,
  ownedGear: [
    'Scooper',
    'Magnet',
    'Bubble Wand',
    'Golden Rake',
    'Porcelain Dipper',
    'Pouch',
    'Backpack',
    'Canister',
    'Port-O-Hive',
    'Blue Port-O-Hive',
    'Porcelain Port-O-Hive',
    'Helmet',
    'Propeller Hat',
    "Beekeeper's Mask",
    'Honey Mask',
    'Bubble Mask',
    'Brave Guard',
    'Blue Guard',
    'Elite Blue Guard',
    'Looker Guard',
    'Red Guard',
    'Basic Boots',
    'Hiking Boots',
    "Beekeeper's Boots",
    'Belt Pocket',
    'Belt Bag',
    'Mondo Belt Bag',
    'Honeycomb Belt',
    'Basic Sprinkler',
    'Silver Soakers',
    'Golden Gushers',
    'Parachute',
    'Glider',
    'PlasticPlanter',
    'CandyPlanter',
    'Blue ClayPlanter',
    'Red ClayPlanter',
  ],
  materials: {
    BlueExtract: 85,
    RedExtract: 60,
    Oil: 45,
    Enzymes: 40,
    Glue: 55,
    Glitter: 28,
    TropicalDrink: 15,
    SoftWax: 30,
    HardWax: 12,
    SwirledWax: 3,
    CausticWax: 1,
    SuperSmoothie: 0,
    Turpentine: 0,
    StarJelly: 8,
    DiamondEgg: 2,
    SpiritPetal: 0,
    Stinger: 95,
    MoonCharm: 180,
    Ticket: 320,
    Gumdrops: 420,
  },
  crafted: {
    BlueExtract: 85,
    RedExtract: 60,
    Oil: 45,
    Enzymes: 40,
    Glue: 55,
    Glitter: 28,
    TropicalDrink: 15,
    SoftWax: 30,
    HardWax: 12,
    SwirledWax: 3,
    CausticWax: 1,
    StarJelly: 8,
  },
  amulets: ['Star Amulet', 'Moon Amulet', 'King Beetle Amulet', 'Ant Amulet'],
  nectar: {
    Comforting: 82,
    Motivating: 64,
    Refreshing: 45,
    Satisfying: 71,
    Invigorating: 0,
  },
  gates: {
    RedHQ: true,
    BlueHQ: true,
    DapperShop: true,
    BadgeGuild: true,
    AceRoom: true,
  },
};

export const EMPTY_SNAPSHOT: PlayerSnapshot = {
  bees: null,
  slots: null,
  avgLevel: null,
  gifted: null,
  mythic: null,
  event: null,
  honey: null,
  badgeTotal: null,
  ownedGear: [],
  materials: {},
  crafted: {},
  amulets: [],
  nectar: {
    Comforting: null,
    Motivating: null,
    Refreshing: null,
    Satisfying: null,
    Invigorating: null,
  },
  gates: {
    RedHQ: null,
    BlueHQ: null,
    DapperShop: null,
    BadgeGuild: null,
    AceRoom: null,
  },
};

const BLUE_RANK = new Map<string, number>(BLUE_ORDER.map((item, idx) => [item, idx]));

function getStageForBees(bees: number | null): StageDef {
  const count = bees ?? 0;
  let current = STAGES[0];
  for (const stage of STAGES) {
    if (count >= stage.minBees) current = stage;
  }
  return current;
}

function rollupStatus(children: GraphNode[]): {
  status: NodeStatus;
  done: number;
  total: number;
  progress: number;
} {
  if (children.length === 0) {
    return { status: 'Unknown', done: 0, total: 0, progress: 0 };
  }
  let done = 0;
  let total = 0;
  let hasInProgress = false;
  let hasMissing = false;
  let hasAvailable = false;
  let hasLocked = false;
  let allDone = true;

  for (const child of children) {
    const cTotal = child.kind === 'branch' || child.kind === 'track' ? child.total : 1;
    const cDone =
      child.kind === 'branch' || child.kind === 'track'
        ? child.done
        : child.status === 'Completed'
          ? 1
          : 0;
    total += cTotal;
    done += cDone;

    if (child.status !== 'Completed') allDone = false;
    if (child.status === 'InProgress') hasInProgress = true;
    else if (child.status === 'MissingMaterials') hasMissing = true;
    else if (child.status === 'Available') hasAvailable = true;
    else if (child.status === 'Locked') hasLocked = true;
  }

  let status: NodeStatus = 'Unknown';
  if (allDone) status = 'Completed';
  else if (done > 0 || hasInProgress) status = 'InProgress';
  else if (hasMissing) status = 'MissingMaterials';
  else if (hasAvailable) status = 'Available';
  else if (hasLocked) status = 'Locked';

  const progress = total > 0 ? Math.round((done / total) * 100) : 0;
  return { status, done, total, progress };
}

function sortItemsByProfile(
  items: string[],
  profile: ProfileName,
  customItems: string[]
): string[] {
  if (profile === 'Blue') {
    return [...items].sort((a, b) => {
      const ra = BLUE_RANK.get(a) ?? Number.MAX_SAFE_INTEGER;
      const rb = BLUE_RANK.get(b) ?? Number.MAX_SAFE_INTEGER;
      return ra - rb;
    });
  }
  if (profile === 'Custom' && customItems.length > 0) {
    const rank = new Map<string, number>(
      customItems.map((name, i) => [name.trim().toLowerCase(), i])
    );
    return [...items].sort((a, b) => {
      const ra = rank.get(a.toLowerCase()) ?? Number.MAX_SAFE_INTEGER;
      const rb = rank.get(b.toLowerCase()) ?? Number.MAX_SAFE_INTEGER;
      return ra - rb;
    });
  }
  return [...items];
}

// Replicates ap.build(snapshot) from docs/PROGRESSION_GRAPH.md and atlas1.2.lua
export function buildProgressionModel(
  snapshot: PlayerSnapshot,
  settings: ProgressSettings
): ProgressModel {
  const start = performance.now();
  const nodes: Record<string, GraphNode> = {};
  const order: string[] = [];
  const branches: string[] = [];
  const ownedSet = new Set(snapshot.ownedGear);
  const amuletSet = new Set(snapshot.amulets);

  const addNode = (node: GraphNode) => {
    nodes[node.id] = node;
    order.push(node.id);
    return node;
  };

  const addBranch = (name: string, desc: string): GraphNode => {
    const id = `branch:${name}`;
    branches.push(id);
    return addNode({
      id,
      title: name,
      kind: 'branch',
      category: name,
      status: 'Unknown',
      progress: 0,
      done: 0,
      total: 0,
      desc,
      deps: [],
      children: [],
      parent: null,
    });
  };

  // 1. Gear Progression
  const gearBranch = addBranch(
    'Gear Progression',
    'All 10 gear tracks ordered by active profile (Blue uses BLUE_ORDER from atlas1.2.lua).'
  );
  const gearNodeByName = new Map<string, string>();
  let nextGear: GraphNode | null = null;

  for (const trackKey of TRACK_ORDER) {
    const trackId = `track:${trackKey}`;
    const trackNode = addNode({
      id: trackId,
      title: TRACK_TITLES[trackKey],
      kind: 'track',
      category: 'Gear Progression',
      status: 'Unknown',
      progress: 0,
      done: 0,
      total: 0,
      desc: `${TRACK_TITLES[trackKey]} progression track (${GEAR_ITEMS[trackKey].length} items).`,
      deps: [],
      children: [],
      parent: gearBranch.id,
    });
    gearBranch.children.push(trackId);

    const sortedItems = sortItemsByProfile(
      GEAR_ITEMS[trackKey],
      settings.profile,
      settings.customItems
    );

    for (const item of sortedItems) {
      const id = `gear:${trackKey}:${item}`;
      const isOwned = ownedSet.has(item);
      const status: NodeStatus = isOwned
        ? 'Completed'
        : snapshot.honey === null
          ? 'Unknown'
          : 'Available';
      const node = addNode({
        id,
        title: item,
        kind: 'goal',
        category: TRACK_TITLES[trackKey],
        status,
        progress: isOwned ? 100 : 0,
        done: isOwned ? 1 : 0,
        total: 1,
        desc: isOwned
          ? 'Marked owned in local snapshot.'
          : 'Exact ItemPackages.GetCost price requires live game client.',
        deps: [],
        children: [],
        parent: trackId,
        spriteKey: item,
      });
      trackNode.children.push(id);
      gearNodeByName.set(item, id);
      if (!isOwned && !nextGear && trackKey !== 'planters') {
        nextGear = node;
      }
    }

    const r = rollupStatus(trackNode.children.map((cid) => nodes[cid]));
    trackNode.status = r.status;
    trackNode.done = r.done;
    trackNode.total = r.total;
    trackNode.progress = r.progress;
  }

  // 2. Material Progression
  const matBranch = addBranch(
    'Material Progression',
    '53 tracked crafting/progression materials from docs/material-sources.md.'
  );
  for (const mat of MATERIAL_SOURCES) {
    const id = `mat:${mat.key}`;
    const count = snapshot.materials[mat.key];
    const status: NodeStatus =
      count === undefined || count === null
        ? 'Unknown'
        : count > 0
          ? 'InProgress'
          : 'Available';
    addNode({
      id,
      title: mat.key,
      kind: 'material',
      category: 'Material Progression',
      status,
      progress: count && count > 0 ? 100 : 0,
      done: 0,
      total: 1,
      desc: mat.sources,
      deps: [],
      children: [],
      parent: matBranch.id,
      spriteKey: mat.key,
    });
    matBranch.children.push(id);
  }

  // 3. Crafting
  const craftBranch = addBranch(
    'Crafting',
    'Blender recipes listed in atlas1.2.lua / docs/mechanics/crafting.md. Recipe ingredient quantities load from live client BlenderRecipes.'
  );
  for (const recipe of BLENDER_RECIPES) {
    const id = `craft:${recipe}`;
    const held = snapshot.crafted[recipe];
    const status: NodeStatus =
      held !== undefined && held !== null && held > 0 ? 'Completed' : 'Unknown';
    const matId = `mat:${recipe}`;
    const deps = nodes[matId] ? [matId] : [];
    addNode({
      id,
      title: recipe,
      kind: 'goal',
      category: 'Crafting',
      status,
      progress: status === 'Completed' ? 100 : 0,
      done: status === 'Completed' ? 1 : 0,
      total: 1,
      desc:
        held !== undefined && held !== null
          ? `Held in local snapshot: ${held.toLocaleString()}.`
          : 'Held count not set in local snapshot.',
      deps,
      children: [],
      parent: craftBranch.id,
      spriteKey: recipe,
    });
    craftBranch.children.push(id);
  }

  // 4. Hive Progression
  const hiveBranch = addBranch(
    'Hive Progression',
    'Targets from PROGRESSION_GRAPH.md: 50 bees, 50 hive slots, average level 25, 40 gifted types.'
  );
  const numericGoals: Array<{
    id: string;
    title: string;
    value: number | null;
    target: number | null;
    desc: string;
  }> = [
    { id: 'hive:bees', title: 'Bees', value: snapshot.bees, target: 50, desc: 'Target: 50 bees.' },
    { id: 'hive:slots', title: 'Hive Slots', value: snapshot.slots, target: 50, desc: 'Target: 50 hive slots.' },
    { id: 'hive:level', title: 'Average Bee Level', value: snapshot.avgLevel, target: 25, desc: 'Target: average level 25.' },
    { id: 'hive:gifted', title: 'Gifted Types', value: snapshot.gifted, target: 40, desc: 'Target: 40 gifted types.' },
    { id: 'hive:mythic', title: 'Mythic Bees', value: snapshot.mythic, target: null, desc: 'Count of Mythic bees in hive.' },
    { id: 'hive:event', title: 'Event Bees', value: snapshot.event, target: null, desc: 'Count of Event bees in hive.' },
  ];

  for (const g of numericGoals) {
    let status: NodeStatus = 'Unknown';
    let progress = 0;
    if (g.value !== null) {
      if (g.target !== null) {
        status = g.value >= g.target ? 'Completed' : 'InProgress';
        progress = Math.min(100, Math.round((g.value / g.target) * 100));
      } else {
        status = 'Available';
        progress = g.value > 0 ? 100 : 0;
      }
    }
    addNode({
      id: g.id,
      title: g.title,
      kind: 'goal',
      category: 'Hive Progression',
      status,
      progress,
      done: status === 'Completed' ? 1 : 0,
      total: 1,
      desc:
        g.value !== null
          ? `${g.desc} Current: ${g.value}${g.target ? ` / ${g.target}` : ''}.`
          : `${g.desc} Current: unknown.`,
      deps: [],
      children: [],
      parent: hiveBranch.id,
    });
    hiveBranch.children.push(g.id);
  }

  // 5. Gifted Collection
  const giftedBranch = addBranch('Gifted Collection', 'Tracked gifted bee type count.');
  const giftedCountStatus: NodeStatus =
    snapshot.gifted === null ? 'Unknown' : snapshot.gifted >= 40 ? 'Completed' : 'InProgress';
  addNode({
    id: 'gifted:count',
    title: 'Gifted Bee Types',
    kind: 'goal',
    category: 'Gifted Collection',
    status: giftedCountStatus,
    progress: snapshot.gifted === null ? 0 : Math.min(100, Math.round((snapshot.gifted / 40) * 100)),
    done: giftedCountStatus === 'Completed' ? 1 : 0,
    total: 1,
    desc:
      snapshot.gifted === null
        ? 'Not set in local snapshot.'
        : `${snapshot.gifted} / 40 gifted bee types (Supreme Star Amulet threshold).`,
    deps: [],
    children: [],
    parent: giftedBranch.id,
  });
  giftedBranch.children.push('gifted:count');

  // 6. Event Bees
  const eventBranch = addBranch('Event Bees', 'Count of Event rarity bees in your hive.');
  addNode({
    id: 'event:count',
    title: 'Event Bees Owned',
    kind: 'goal',
    category: 'Event Bees',
    status: snapshot.event === null ? 'Unknown' : 'Available',
    progress: snapshot.event && snapshot.event > 0 ? 100 : 0,
    done: 0,
    total: 1,
    desc:
      snapshot.event === null
        ? 'Not set in local snapshot.'
        : `${snapshot.event} event bees recorded.`,
    deps: [],
    children: [],
    parent: eventBranch.id,
  });
  eventBranch.children.push('event:count');

  // 7. Nectars
  const nectarBranch = addBranch('Nectars', 'Five nectar buff bars (100% = 24h cap).');
  for (const name of NECTARS) {
    const val = snapshot.nectar[name];
    const id = `nectar:${name}`;
    const status: NodeStatus =
      val === null
        ? 'Unknown'
        : val >= 100
          ? 'Completed'
          : val > 0
            ? 'InProgress'
            : 'Available';
    addNode({
      id,
      title: `${name} Nectar`,
      kind: 'goal',
      category: 'Nectars',
      status,
      progress: val ?? 0,
      done: status === 'Completed' ? 1 : 0,
      total: 1,
      desc:
        val === null
          ? 'Bar percentage unread.'
          : `${val}% full (~${((val / 100) * 24).toFixed(2)}h remaining).`,
      deps: [],
      children: [],
      parent: nectarBranch.id,
    });
    nectarBranch.children.push(id);
  }

  // 8. Planters
  const planterBranch = addBranch('Planters', 'Owned planter collection (10 tracked planters).');
  for (const planter of GEAR_ITEMS.planters) {
    const id = `planter:${planter}`;
    const owned = ownedSet.has(planter);
    addNode({
      id,
      title: planter,
      kind: 'goal',
      category: 'Planters',
      status: owned ? 'Completed' : 'Unknown',
      progress: owned ? 100 : 0,
      done: owned ? 1 : 0,
      total: 1,
      desc: owned ? 'Owned in local snapshot.' : 'Toggle ownership in Snapshot Editor.',
      deps: [],
      children: [],
      parent: planterBranch.id,
      spriteKey: planter,
    });
    planterBranch.children.push(id);
  }

  // 9. Badges
  const badgesBranch = addBranch('Badges', 'Total tier sum across player badges.');
  addNode({
    id: 'badges:total',
    title: 'Total Badge Tiers',
    kind: 'goal',
    category: 'Badges',
    status: snapshot.badgeTotal === null ? 'Unknown' : 'Available',
    progress: snapshot.badgeTotal && snapshot.badgeTotal > 0 ? 100 : 0,
    done: 0,
    total: 1,
    desc:
      snapshot.badgeTotal === null
        ? 'Not set in local snapshot.'
        : `Sum of badge tiers: ${snapshot.badgeTotal}.`,
    deps: [],
    children: [],
    parent: badgesBranch.id,
  });
  badgesBranch.children.push('badges:total');

  // 10. Amulets
  const amuletBranch = addBranch('Amulets', 'Common amulets equipped/recorded.');
  for (const name of AMULET_NAMES) {
    const id = `amulet:${name}`;
    const has = amuletSet.has(name);
    addNode({
      id,
      title: name,
      kind: 'goal',
      category: 'Amulets',
      status: has ? 'Completed' : 'Unknown',
      progress: has ? 100 : 0,
      done: has ? 1 : 0,
      total: 1,
      desc: has ? 'Equipped/recorded in local snapshot.' : 'Not recorded in local snapshot.',
      deps: [],
      children: [],
      parent: amuletBranch.id,
    });
    amuletBranch.children.push(id);
  }

  // 11. Quests (per PROGRESSION_GRAPH.md: always Unknown locally)
  const questBranch = addBranch(
    'Quests',
    'Quest progress is not in the local snapshot, so NPC quest nodes stay Unknown.'
  );
  for (const npc of QUEST_NPCS) {
    const id = `quest:${npc}`;
    addNode({
      id,
      title: npc,
      kind: 'goal',
      category: 'Quests',
      status: 'Unknown',
      progress: 0,
      done: 0,
      total: 1,
      desc: 'Quest state is not readable offline (PROGRESSION_GRAPH.md).',
      deps: [],
      children: [],
      parent: questBranch.id,
    });
    questBranch.children.push(id);
  }

  // 12. Zones
  const zoneBranch = addBranch('Zones', 'Gate flags from t2.gates.');
  for (const gate of GATE_NAMES) {
    const id = `gate:${gate}`;
    const val = snapshot.gates[gate];
    const status: NodeStatus = val === true ? 'Completed' : val === false ? 'Locked' : 'Unknown';
    addNode({
      id,
      title: gate,
      kind: 'goal',
      category: 'Zones',
      status,
      progress: val === true ? 100 : 0,
      done: val === true ? 1 : 0,
      total: 1,
      desc:
        val === true
          ? 'Zone gate unlocked.'
          : val === false
            ? 'Zone gate locked.'
            : 'Gate status unknown.',
      deps: [],
      children: [],
      parent: zoneBranch.id,
    });
    zoneBranch.children.push(id);
  }

  // 13. Endgame Goals (reuses gear nodes per PROGRESSION_GRAPH.md)
  const endgameBranch = addBranch(
    'Endgame Goals',
    'Reuses canonical gear nodes for the 12 Atlas endgame items.'
  );
  for (const item of ENDGAME_ITEMS) {
    const existingId = gearNodeByName.get(item);
    if (existingId) {
      endgameBranch.children.push(existingId);
    }
  }

  // Roll up every branch
  for (const branchId of branches) {
    const b = nodes[branchId];
    const r = rollupStatus(b.children.map((cid) => nodes[cid]));
    b.status = r.status;
    b.done = r.done;
    b.total = r.total;
    b.progress = r.progress;
  }

  // Overall (avoid double-counting Endgame Goals since it reuses gear nodes)
  let totalDone = 0;
  let totalCount = 0;
  for (const branchId of branches) {
    if (branchId === 'branch:Endgame Goals') continue;
    totalDone += nodes[branchId].done;
    totalCount += nodes[branchId].total;
  }
  const overall = totalCount > 0 ? Math.round((totalDone / totalCount) * 100) : 0;

  // Cycle check (DFS with 3 colors over deps)
  const color = new Map<string, 0 | 1 | 2>();
  const cycles: string[] = [];
  const dfs = (id: string) => {
    color.set(id, 1);
    const node = nodes[id];
    if (node) {
      for (const dep of node.deps) {
        const c = color.get(dep) ?? 0;
        if (c === 1) cycles.push(`${id} -> ${dep}`);
        else if (c === 0) dfs(dep);
      }
    }
    color.set(id, 2);
  };
  for (const id of order) {
    if ((color.get(id) ?? 0) === 0) dfs(id);
  }

  return {
    nodes,
    order,
    branches,
    cycles,
    done: totalDone,
    total: totalCount,
    overall,
    stage: getStageForBees(snapshot.bees),
    nextGear,
    buildMs: Math.round((performance.now() - start) * 100) / 100,
  };
}

export function nodePassesFilters(node: GraphNode, settings: ProgressSettings): boolean {
  if (!settings.showLocked && node.status === 'Locked') return false;
  if (!settings.showUnknown && node.status === 'Unknown') return false;
  if (settings.statusFilter !== 'All' && node.status !== settings.statusFilter) return false;
  const q = settings.search.trim().toLowerCase();
  if (q && !node.title.toLowerCase().includes(q) && !node.id.toLowerCase().includes(q)) {
    return false;
  }
  return true;
}

export function computeHistoryDiff(
  prev: PlayerSnapshot | null,
  next: PlayerSnapshot,
  prevModel: ProgressModel | null,
  nextModel: ProgressModel
): string[] {
  if (!prev || !prevModel) return [];
  const events: string[] = [];
  if (prev.bees !== next.bees) {
    events.push(`Bees changed: ${prev.bees ?? '?'} -> ${next.bees ?? '?'}`);
  }
  if (prev.slots !== next.slots) {
    events.push(`Hive slots changed: ${prev.slots ?? '?'} -> ${next.slots ?? '?'}`);
  }
  if (prev.gifted !== next.gifted) {
    events.push(`Gifted types changed: ${prev.gifted ?? '?'} -> ${next.gifted ?? '?'}`);
  }
  if (prev.mythic !== next.mythic) {
    events.push(`Mythic bees changed: ${prev.mythic ?? '?'} -> ${next.mythic ?? '?'}`);
  }
  if (prevModel.stage.id !== nextModel.stage.id) {
    events.push(`Stage changed: ${prevModel.stage.title} -> ${nextModel.stage.title}`);
  }
  if (prev.bees !== null && next.bees !== null) {
    for (const m of MILESTONES) {
      if (prev.bees < m.bees && next.bees >= m.bees) {
        events.push(`Milestone reached: ${m.title}`);
      }
    }
  }
  for (const id of nextModel.order) {
    const nNode = nextModel.nodes[id];
    const pNode = prevModel.nodes[id];
    if (
      nNode.kind === 'goal' &&
      pNode &&
      pNode.status !== 'Completed' &&
      nNode.status === 'Completed'
    ) {
      events.push(`Completed: ${nNode.title}`);
    }
  }
  return events;
}
