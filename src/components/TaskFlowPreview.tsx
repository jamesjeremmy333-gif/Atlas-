import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw } from 'lucide-react';

type AmuletChain = {
  key: string;
  title: string;
  tiers?: string[];
  note?: string;
};

type GearChain = {
  key: string;
  title: string;
  items: { id: string; label: string; full: string }[];
  stretchLast?: boolean;
};

const AMULET_CHAINS: AmuletChain[] = [
  { key: 'Star', title: 'Star', tiers: ['Bronze', 'Silver', 'Gold', 'Diamond', 'Supreme'] },
  { key: 'Cog', title: 'Cog (RBC)', tiers: ['Bronze', 'Silver', 'Gold', 'Diamond', 'Supreme'] },
  { key: 'Ant', title: 'Ant', tiers: ['Bronze', 'Silver', 'Gold', 'Diamond', 'Supreme'] },
  { key: 'Shell', title: 'Shell', tiers: ['Bronze', 'Silver', 'Gold', 'Diamond', 'Supreme'] },
  { key: 'StickBug', title: 'Stick Bug', tiers: ['Bronze', 'Silver', 'Gold', 'Diamond'] },
  { key: 'Moon', title: 'Moon', note: 'Up to +250k Cap (no tiers)' },
  { key: 'KingBeetle', title: 'King Beetle', note: '1-in-7 drop (no tiers)' },
];

const GEAR_CHAINS: GearChain[] = [
  {
    key: 'masks',
    title: 'Masks',
    items: [
      { id: 'mask:Helmet', label: 'Helmet', full: 'Helmet' },
      { id: 'mask:Propeller Hat', label: 'Propeller Hat', full: 'Propeller Hat' },
      { id: 'mask:Beekeepers', label: "Beekeeper's", full: "Beekeeper's Mask" },
      { id: 'mask:Bubble Mask', label: 'Bubble Mask', full: 'Bubble Mask' },
      { id: 'mask:Diamond Mask', label: 'Diamond Mask', full: 'Diamond Mask' },
    ],
  },
  {
    key: 'backpacks',
    title: 'Backpacks',
    items: [
      { id: 'pack:Backpack', label: 'Backpack', full: 'Backpack' },
      { id: 'pack:Canister', label: 'Canister', full: 'Canister' },
      { id: 'pack:Compressor', label: 'Compressor', full: 'Compressor' },
      { id: 'pack:Port-O-Hive', label: 'Port-O-Hive', full: 'Port-O-Hive' },
      { id: 'pack:Blue Port-O', label: 'Blue Port-O', full: 'Blue Port-O-Hive' },
      { id: 'pack:Porcelain', label: 'Porcelain', full: 'Porcelain Port-O-Hive' },
      { id: 'pack:Coconut Canister', label: 'Coconut Canister', full: 'Coconut Canister' },
    ],
  },
  {
    key: 'guards',
    title: 'Guards',
    stretchLast: true,
    items: [
      { id: 'guard:Looker', label: 'Looker', full: 'Looker Guard' },
      { id: 'guard:Brave', label: 'Brave', full: 'Brave Guard' },
      { id: 'guard:Elite Blue', label: 'Elite Blue', full: 'Elite Blue Guard' },
      { id: 'guard:Cobalt Guard', label: 'Cobalt Guard', full: 'Cobalt Guard' },
    ],
  },
  {
    key: 'belts',
    title: 'Belts',
    items: [
      { id: 'belt:Belt Pocket', label: 'Belt Pocket', full: 'Belt Pocket' },
      { id: 'belt:Belt Bag', label: 'Belt Bag', full: 'Belt Bag' },
      { id: 'belt:Mondo Belt', label: 'Mondo Belt', full: 'Mondo Belt Bag' },
      { id: 'belt:Petal Belt', label: 'Petal Belt', full: 'Petal Belt' },
      { id: 'belt:Coconut Belt', label: 'Coconut Belt', full: 'Coconut Belt' },
    ],
  },
  {
    key: 'boots',
    title: 'Boots',
    items: [
      { id: 'boot:Basic Boots', label: 'Basic Boots', full: 'Basic Boots' },
      { id: 'boot:Hiking Boots', label: 'Hiking Boots', full: 'Hiking Boots' },
      { id: 'boot:Beekeepers', label: "Beekeeper's", full: "Beekeeper's Boots" },
      { id: 'boot:Coconut Clogs', label: 'Coconut Clogs', full: 'Coconut Clogs' },
      { id: 'boot:Gummy Boots', label: 'Gummy Boots', full: 'Gummy Boots' },
    ],
  },
  {
    key: 'tools',
    title: 'Tools',
    items: [
      { id: 'tool:Magnet', label: 'Magnet', full: 'Magnet' },
      { id: 'tool:Vacuum', label: 'Vacuum', full: 'Vacuum' },
      { id: 'tool:Electro-Mag', label: 'Electro-Mag', full: 'Electro-Magnet' },
      { id: 'tool:Bubble Wand', label: 'Bubble Wand', full: 'Bubble Wand' },
      { id: 'tool:Porcelain Dip.', label: 'Porcelain Dip.', full: 'Porcelain Dipper' },
      { id: 'tool:Petal Wand', label: 'Petal Wand', full: 'Petal Wand' },
      { id: 'tool:Tide Popper', label: 'Tide Popper', full: 'Tide Popper' },
    ],
  },
  {
    key: 'sprinklers',
    title: 'Sprinklers',
    items: [
      { id: 'spr:Basic', label: 'Basic', full: 'Basic Sprinkler' },
      { id: 'spr:Silver Soakers', label: 'Silver Soakers', full: 'Silver Soakers' },
      { id: 'spr:Golden Gushers', label: 'Golden Gushers', full: 'Golden Gushers' },
      { id: 'spr:Diamond Drench.', label: 'Diamond Drench.', full: 'Diamond Drenchers' },
      { id: 'spr:Supreme Saturator', label: 'Supreme Saturator', full: 'The Supreme Saturator' },
    ],
  },
  {
    key: 'planters',
    title: 'Planters',
    items: [
      { id: 'pl:Plastic', label: 'Plastic', full: 'Plastic Planter' },
      { id: 'pl:Candy', label: 'Candy', full: 'Candy Planter' },
      { id: 'pl:Blue Clay', label: 'Blue Clay', full: 'Blue Clay Planter' },
      { id: 'pl:Red Clay', label: 'Red Clay', full: 'Red Clay Planter' },
      { id: 'pl:Tacky', label: 'Tacky', full: 'Tacky Planter' },
      { id: 'pl:Pesticide', label: 'Pesticide', full: 'Pesticide Planter' },
      { id: 'pl:Hydroponic', label: 'Hydroponic', full: 'Hydroponic Planter' },
      { id: 'pl:Petal', label: 'Petal', full: 'Petal Planter' },
      { id: 'pl:Heat-Treated', label: 'Heat-Treated', full: 'Heat-Treated Planter' },
      { id: 'pl:Plenty', label: 'Plenty', full: 'Planter of Plenty' },
    ],
  },
];

const PRESETS: Record<string, { label: string; owned: string[] }> = {
  empty: { label: 'Empty', owned: [] },
  mid: {
    label: 'Mid Blue',
    owned: [
      'amulet:Star:Gold',
      'amulet:Ant:Gold',
      'amulet:Shell:Silver',
      'amulet:Moon:info',
      'amulet:KingBeetle:info',
      'mask:Bubble Mask',
      'pack:Porcelain',
      'guard:Elite Blue',
      'belt:Mondo Belt',
      'boot:Beekeepers',
      'tool:Porcelain Dip.',
      'spr:Golden Gushers',
      'pl:Red Clay',
    ],
  },
  late: {
    label: 'Late Blue',
    owned: [
      'amulet:Star:Supreme',
      'amulet:Cog:Silver',
      'amulet:Ant:Diamond',
      'amulet:Shell:Gold',
      'amulet:StickBug:Silver',
      'amulet:Moon:info',
      'amulet:KingBeetle:info',
      'mask:Diamond Mask',
      'pack:Coconut Canister',
      'guard:Cobalt Guard',
      'belt:Petal Belt',
      'boot:Coconut Clogs',
      'tool:Petal Wand',
      'spr:Supreme Saturator',
      'pl:Hydroponic',
    ],
  },
  endgame: {
    label: 'Endgame',
    owned: [
      'amulet:Star:Supreme',
      'amulet:Cog:Supreme',
      'amulet:Ant:Supreme',
      'amulet:Shell:Supreme',
      'amulet:StickBug:Diamond',
      'amulet:Moon:info',
      'amulet:KingBeetle:info',
      'mask:Diamond Mask',
      'pack:Coconut Canister',
      'guard:Cobalt Guard',
      'belt:Coconut Belt',
      'boot:Gummy Boots',
      'tool:Tide Popper',
      'spr:Supreme Saturator',
      'pl:Plenty',
    ],
  },
};

type SelectedInfo = {
  id: string;
  title: string;
  chain: string;
  directOwned: boolean;
  autoCompleted: boolean;
};

const ROW_H = 38;
const ROW_GAP = 10;
const PITCH_Y = ROW_H + ROW_GAP;
const ROOT_X = 20;
const ROOT_W = 128;
const ROOT_H = 54;
const CAT_X = 216;
const CAT_W = 148;
const CHAIN_X = 404;
const RIGHT_X = 1244;
const SPAN_W = RIGHT_X - CHAIN_X;
const AMULET_GROUP_W = 126;
const AMULET_GAP = 16;
const AMULET_STEP_W = Math.floor((SPAN_W - AMULET_GROUP_W - AMULET_GAP * 5) / 5);

function bezierPath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) * 0.5;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export function TaskFlowPreview() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const zoomAnchorRef = useRef<{
    worldX: number;
    worldY: number;
    relX: number;
    relY: number;
    nextZoom: number;
  } | null>(null);
  const [zoom, setZoom] = useState(0.85);
  const [isDragging, setIsDragging] = useState(false);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const panRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0,
    lastEnd: 0,
  });
  const [ownedIds, setOwnedIds] = useState<Set<string>>(() => new Set(PRESETS.mid.owned));
  const [selectedId, setSelectedId] = useState<string>('mask:Bubble Mask');

  const computed = useMemo(() => {
    const completed = new Set<string>();
    const implied = new Set<string>();

    for (const chain of AMULET_CHAINS) {
      if (chain.tiers) {
        let highest = -1;
        chain.tiers.forEach((tier, idx) => {
          if (ownedIds.has(`amulet:${chain.key}:${tier}`)) highest = idx;
        });
        if (highest >= 0) {
          chain.tiers.forEach((tier, idx) => {
            const id = `amulet:${chain.key}:${tier}`;
            if (idx <= highest) completed.add(id);
            if (idx < highest && !ownedIds.has(id)) implied.add(id);
          });
        }
      } else {
        const id = `amulet:${chain.key}:info`;
        if (ownedIds.has(id)) completed.add(id);
      }
    }

    for (const chain of GEAR_CHAINS) {
      let highest = -1;
      chain.items.forEach((item, idx) => {
        if (ownedIds.has(item.id)) highest = idx;
      });
      if (highest >= 0) {
        chain.items.forEach((item, idx) => {
          if (idx <= highest) completed.add(item.id);
          if (idx < highest && !ownedIds.has(item.id)) implied.add(item.id);
        });
      }
    }

    return { completed, implied };
  }, [ownedIds]);

  const layout = useMemo(() => {
    const curves: { d: string; color: string }[] = [];
    const arrows: { x1: number; x2: number; y: number; done: boolean }[] = [];
    const cards: {
      id: string;
      x: number;
      y: number;
      w: number;
      h: number;
      label: string;
      full: string;
      chain: string;
      role: 'root' | 'amulets' | 'cat' | 'item';
      isEnd?: boolean;
      isDone: boolean;
      isImplied: boolean;
      clickable: boolean;
    }[] = [];

    let y = 20;
    const branchAnchors: number[] = [];
    const amuletRows: number[] = [];

    for (const chain of AMULET_CHAINS) {
      const cy = y + ROW_H / 2;
      const leafIds = chain.tiers
        ? chain.tiers.map((t) => `amulet:${chain.key}:${t}`)
        : [`amulet:${chain.key}:info`];
      const allDone = leafIds.every((id) => computed.completed.has(id));

      cards.push({
        id: `amulet-group:${chain.key}`,
        x: CHAIN_X,
        y,
        w: AMULET_GROUP_W,
        h: ROW_H,
        label: chain.title,
        full: `${chain.title} Amulet Chain`,
        chain: 'Amulets',
        role: 'cat',
        isDone: allDone,
        isImplied: false,
        clickable: false,
      });

      let pxEnd = CHAIN_X + AMULET_GROUP_W;
      let ix = pxEnd + AMULET_GAP;

      if (chain.tiers) {
        chain.tiers.forEach((tier, idx) => {
          const id = `amulet:${chain.key}:${tier}`;
          const iw = idx === 4 ? RIGHT_X - ix : AMULET_STEP_W;
          const isDone = computed.completed.has(id);
          const isImplied = computed.implied.has(id);
          arrows.push({ x1: pxEnd, x2: ix, y: cy, done: isDone });
          cards.push({
            id,
            x: ix,
            y,
            w: iw,
            h: ROW_H,
            label: tier,
            full: `${tier} ${chain.title} Amulet`,
            chain: `${chain.title} Amulet`,
            role: 'item',
            isEnd: idx === chain.tiers!.length - 1,
            isDone,
            isImplied,
            clickable: true,
          });
          pxEnd = ix + iw;
          ix = pxEnd + AMULET_GAP;
        });
      } else {
        const id = `amulet:${chain.key}:info`;
        const iw = chain.key === 'Moon' ? 256 : 228;
        const isDone = computed.completed.has(id);
        arrows.push({ x1: pxEnd, x2: ix, y: cy, done: isDone });
        cards.push({
          id,
          x: ix,
          y,
          w: iw,
          h: ROW_H,
          label: chain.note || chain.title,
          full: `${chain.title} Amulet — ${chain.note}`,
          chain: `${chain.title} Amulet`,
          role: 'item',
          isDone,
          isImplied: false,
          clickable: true,
        });
      }

      amuletRows.push(cy);
      y += PITCH_Y;
    }

    const parentCy = amuletRows[0];
    const allAmuletsDone = AMULET_CHAINS.every((c) =>
      c.tiers
        ? c.tiers.every((t) => computed.completed.has(`amulet:${c.key}:${t}`))
        : computed.completed.has(`amulet:${c.key}:info`)
    );
    cards.push({
      id: 'branch:amulets',
      x: CAT_X,
      y: parentCy - ROW_H / 2,
      w: CAT_W,
      h: ROW_H,
      label: 'Amulets',
      full: 'Amulets (7 Wiki Chains)',
      chain: 'Amulets',
      role: 'amulets',
      isDone: allAmuletsDone,
      isImplied: false,
      clickable: false,
    });
    for (const rcy of amuletRows) {
      curves.push({
        d: bezierPath(CAT_X + CAT_W, parentCy, CHAIN_X, rcy),
        color: '#3ab8d6',
      });
    }
    branchAnchors.push(parentCy);

    y += 8;
    const dividerY = y;
    y += 18;

    for (const chain of GEAR_CHAINS) {
      const cy = y + ROW_H / 2;
      const allDone = chain.items.every((item) => computed.completed.has(item.id));
      cards.push({
        id: `cat:${chain.key}`,
        x: CAT_X,
        y,
        w: CAT_W,
        h: ROW_H,
        label: chain.title,
        full: chain.title,
        chain: chain.title,
        role: 'cat',
        isDone: allDone,
        isImplied: false,
        clickable: false,
      });

      const count = chain.items.length;
      if (chain.stretchLast && count === 4) {
        const gw = 114;
        const ggap = 28;
        const positions = [
          CHAIN_X + 22,
          CHAIN_X + 22 + gw + ggap,
          CHAIN_X + 22 + (gw + ggap) * 2,
          RIGHT_X - 118,
        ];
        const widths = [gw, gw, gw, 118];
        let pxEnd = CAT_X + CAT_W;
        chain.items.forEach((item, idx) => {
          const ix = positions[idx];
          const iw = widths[idx];
          const isDone = computed.completed.has(item.id);
          const isImplied = computed.implied.has(item.id);
          arrows.push({ x1: pxEnd, x2: ix, y: cy, done: isDone });
          cards.push({
            id: item.id,
            x: ix,
            y,
            w: iw,
            h: ROW_H,
            label: item.label,
            full: item.full,
            chain: chain.title,
            role: 'item',
            isEnd: idx === count - 1,
            isDone,
            isImplied,
            clickable: true,
          });
          pxEnd = ix + iw;
        });
      } else {
        const gap = count >= 9 ? 10 : count >= 7 ? 14 : 22;
        const usable = SPAN_W - 22 - gap * Math.max(0, count - 1);
        const baseW = Math.floor(usable / Math.max(1, count));
        let pxEnd = CAT_X + CAT_W;
        let ix = CHAIN_X + 22;
        chain.items.forEach((item, idx) => {
          const iw = idx === count - 1 ? RIGHT_X - ix : baseW;
          const isDone = computed.completed.has(item.id);
          const isImplied = computed.implied.has(item.id);
          arrows.push({ x1: pxEnd, x2: ix, y: cy, done: isDone });
          cards.push({
            id: item.id,
            x: ix,
            y,
            w: iw,
            h: ROW_H,
            label: item.label,
            full: item.full,
            chain: chain.title,
            role: 'item',
            isEnd: idx === count - 1,
            isDone,
            isImplied,
            clickable: true,
          });
          pxEnd = ix + iw;
          ix = pxEnd + gap;
        });
      }

      branchAnchors.push(cy);
      y += PITCH_Y;
    }

    const totalW = RIGHT_X + 24;
    const totalH = y + 18;
    const rootCy = Math.round((branchAnchors[0] + branchAnchors[branchAnchors.length - 1]) / 2);

    cards.push({
      id: 'flow:root',
      x: ROOT_X,
      y: rootCy - ROOT_H / 2,
      w: ROOT_W,
      h: ROOT_H,
      label: 'Blue',
      full: 'Blue Hive Progression',
      chain: 'Profile',
      role: 'root',
      isDone: false,
      isImplied: false,
      clickable: false,
    });
    for (const bcy of branchAnchors) {
      curves.push({
        d: bezierPath(ROOT_X + ROOT_W, rootCy, CAT_X, bcy),
        color: '#3ab8d6',
      });
    }

    return { curves, arrows, cards, dividerY, totalW, totalH };
  }, [computed]);

  const totalClickable = useMemo(() => {
    const a = AMULET_CHAINS.reduce((sum, c) => sum + (c.tiers ? c.tiers.length : 1), 0);
    const g = GEAR_CHAINS.reduce((sum, c) => sum + c.items.length, 0);
    return a + g;
  }, []);

  const toggleItem = (id: string) => {
    if (panRef.current.moved || performance.now() - panRef.current.lastEnd < 120) {
      return;
    }
    setSelectedId(id);
    setOwnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const scrollHorizontal = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const adjustZoom = useCallback((delta: number, clientX?: number, clientY?: number) => {
    const el = scrollRef.current;
    const prevZoom = zoomRef.current;
    const nextZoom = Math.min(1.5, Math.max(0.4, Math.round((prevZoom + delta) * 20) / 20));
    if (nextZoom === prevZoom) return;

    if (el) {
      const rect = el.getBoundingClientRect();
      const relX =
        clientX !== undefined
          ? Math.max(0, Math.min(rect.width, clientX - rect.left))
          : rect.width * 0.5;
      const relY =
        clientY !== undefined
          ? Math.max(0, Math.min(rect.height, clientY - rect.top))
          : rect.height * 0.5;
      const worldX = (el.scrollLeft + relX) / prevZoom;
      const worldY = (el.scrollTop + relY) / prevZoom;
      zoomAnchorRef.current = { worldX, worldY, relX, relY, nextZoom };
    }

    zoomRef.current = nextZoom;
    setZoom(nextZoom);
  }, []);

  useLayoutEffect(() => {
    const anchor = zoomAnchorRef.current;
    const el = scrollRef.current;
    if (!anchor || !el) return;
    zoomAnchorRef.current = null;
    const maxLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const maxTop = Math.max(0, el.scrollHeight - el.clientHeight);
    el.scrollLeft = Math.max(0, Math.min(maxLeft, anchor.worldX * anchor.nextZoom - anchor.relX));
    el.scrollTop = Math.max(0, Math.min(maxTop, anchor.worldY * anchor.nextZoom - anchor.relY));
  }, [zoom]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) === 0 && Math.abs(e.deltaX) === 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (Math.abs(e.deltaY) > 0) {
        adjustZoom(e.deltaY < 0 ? 0.1 : -0.1, e.clientX, e.clientY);
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      const p = panRef.current;
      if (!p.active) return;
      const dx = e.clientX - p.startX;
      const dy = e.clientY - p.startY;
      if (!p.moved && Math.hypot(dx, dy) >= 5) {
        p.moved = true;
        setIsDragging(true);
      }
      if (p.moved) {
        el.scrollLeft = p.scrollLeft - dx;
        el.scrollTop = p.scrollTop - dy;
      }
    };
    const onPointerUp = () => {
      const p = panRef.current;
      if (!p.active) return;
      if (p.moved) {
        p.lastEnd = performance.now();
      }
      p.active = false;
      p.moved = false;
      setIsDragging(false);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [adjustZoom]);

  const selectedInfo: SelectedInfo | null = useMemo(() => {
    const card = layout.cards.find((c) => c.id === selectedId);
    if (!card || !card.clickable) return null;
    return {
      id: card.id,
      title: card.full,
      chain: card.chain,
      directOwned: ownedIds.has(card.id),
      autoCompleted: computed.implied.has(card.id),
    };
  }, [layout.cards, selectedId, ownedIds, computed.implied]);

  return (
    <div className="space-y-4">
      {/* Control strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1f3447] bg-[#0d1624] px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white">Task Flow Preview (Blue)</h2>
            <p className="text-[11px] text-slate-400">
              Кликни по любому предмету или амулету, чтобы проверить зелёную подсветку и каскадное автозаполнение ({computed.completed.size}/{totalClickable})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {Object.entries(PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => setOwnedIds(new Set(preset.owned))}
              className="rounded-md border border-[#254d66] bg-[#122638] px-2.5 py-1 text-xs font-medium text-cyan-100 transition hover:bg-[#193852]"
            >
              {preset.label}
            </button>
          ))}
          <button
            onClick={() => setOwnedIds(new Set())}
            className="inline-flex items-center gap-1 rounded-md border border-[#2f3d4f] bg-[#161e2a] px-2.5 py-1 text-xs text-slate-300 transition hover:bg-[#222d3d]"
            title="Clear all"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Exact Task Flow window */}
      <div className="overflow-hidden rounded-xl border border-[#26465f] bg-[#090f18] shadow-2xl">
        {/* Roblox-style Task Flow header bar (no Focus button) */}
        <div className="flex items-center justify-between border-b border-[#213b50] bg-[#1e2738] px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-tight text-white">Task Flow</span>
            <span className="text-[11px] text-cyan-300/80">View: Flow | Profile: Blue</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => scrollHorizontal(-220)}
              className="flex h-7 w-7 items-center justify-center rounded bg-[#142c3e] text-slate-100 transition hover:bg-[#1d425c]"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => adjustZoom(-0.1)}
              className="flex h-7 w-7 items-center justify-center rounded bg-[#142c3e] text-slate-100 transition hover:bg-[#1d425c]"
              aria-label="Zoom out"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[46px] text-center font-mono text-xs font-bold text-white">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => adjustZoom(0.1)}
              className="flex h-7 w-7 items-center justify-center rounded bg-[#142c3e] text-slate-100 transition hover:bg-[#1d425c]"
              aria-label="Zoom in"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => scrollHorizontal(220)}
              className="flex h-7 w-7 items-center justify-center rounded bg-[#142c3e] text-slate-100 transition hover:bg-[#1d425c]"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Board (wheel zooms to cursor; drag pans camera) */}
        <div
          ref={scrollRef}
          onPointerDown={(e) => {
            if (e.button !== 0 && e.button !== 1) return;
            const el = scrollRef.current;
            if (!el) return;
            panRef.current = {
              active: true,
              moved: false,
              startX: e.clientX,
              startY: e.clientY,
              scrollLeft: el.scrollLeft,
              scrollTop: el.scrollTop,
              lastEnd: panRef.current.lastEnd,
            };
          }}
          className={`select-none overflow-auto overscroll-contain bg-[#090f18] p-3 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(circle at 22% 10%, rgba(28, 175, 220, 0.14), transparent 36%), radial-gradient(circle at 88% 85%, rgba(22, 120, 160, 0.10), transparent 40%)',
          }}
        >
          <div
            className="relative mx-auto"
            style={{
              width: Math.ceil(layout.totalW * zoom),
              height: Math.ceil(layout.totalH * zoom),
            }}
          >
            <div
              className="relative origin-top-left"
              style={{
                width: layout.totalW,
                height: layout.totalH,
                transform: `scale(${zoom})`,
              }}
            >
              {/* SVG Curves, Divider & Arrow Connectors */}
              <svg
                width={layout.totalW}
                height={layout.totalH}
                className="pointer-events-none absolute inset-0"
              >
                <line
                  x1={CAT_X}
                  y1={layout.dividerY}
                  x2={RIGHT_X}
                  y2={layout.dividerY}
                  stroke="#32607a"
                  strokeWidth={1}
                />

                {layout.curves.map((c, idx) => (
                  <path
                    key={`curve-${idx}`}
                    d={c.d}
                    fill="none"
                    stroke={c.color}
                    strokeWidth={2}
                    strokeOpacity={0.9}
                  />
                ))}

                {layout.arrows.map((a, idx) => {
                  const color = a.done ? '#66e898' : '#3ab8d6';
                  return (
                    <g key={`arrow-${idx}`}>
                      <line
                        x1={a.x1}
                        y1={a.y}
                        x2={a.x2 - 5}
                        y2={a.y}
                        stroke={color}
                        strokeWidth={2}
                      />
                      <polygon
                        points={`${a.x2},${a.y} ${a.x2 - 6},${a.y - 3.5} ${a.x2 - 6},${a.y + 3.5}`}
                        fill={color}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Cards */}
              {layout.cards.map((card) => {
                const isSelected = card.id === selectedId;
                const isAmuletsParent = card.role === 'amulets';
                const isRoot = card.role === 'root';
                const isCat = card.role === 'cat';

                let bg = '#1c88a2';
                let border = '#36b6d4';
                let text = '#08161e';
                let shadow = 'none';

                if (card.isDone) {
                  bg = '#228a4e';
                  border = '#66e898';
                  text = '#f6fff8';
                  shadow = card.isEnd
                    ? '0 0 14px rgba(102, 232, 152, 0.48)'
                    : '0 0 6px rgba(102, 232, 152, 0.22)';
                } else if (isAmuletsParent) {
                  bg = '#1adaf8';
                  border = '#8cf2ff';
                  text = '#08161e';
                  shadow = '0 0 22px rgba(34, 224, 255, 0.85), 0 0 8px rgba(140, 242, 255, 0.7)';
                } else if (card.isEnd) {
                  bg = '#1c96b4';
                  border = '#5cecff';
                  text = '#08161e';
                  shadow = '0 0 14px rgba(64, 232, 255, 0.55)';
                } else if (isRoot) {
                  bg = '#229cb8';
                  border = '#42c4e2';
                  text = '#08161e';
                  shadow = '0 0 10px rgba(48, 192, 224, 0.3)';
                } else if (isCat) {
                  bg = '#2096b2';
                  border = '#40c0de';
                  text = '#08161e';
                }

                if (isSelected && card.clickable) {
                  border = '#ffe47a';
                }

                const fontSize = 12;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => card.clickable && toggleItem(card.id)}
                    style={{
                      left: card.x,
                      top: card.y,
                      width: card.w,
                      height: card.h,
                      backgroundColor: bg,
                      borderColor: border,
                      color: text,
                      boxShadow: shadow,
                      fontSize,
                    }}
                    className={`absolute flex items-center justify-center rounded-lg border-[1.75px] px-1 text-center font-bold leading-tight transition-all duration-150 ${
                      card.clickable ? 'cursor-pointer hover:brightness-110' : 'cursor-default'
                    }`}
                    title={
                      card.clickable
                        ? `${card.full} — click to toggle owned`
                        : card.full
                    }
                  >
                    {card.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Node Details strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1f3447] bg-[#0d1624] px-4 py-3 text-xs">
        {selectedInfo ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-white">{selectedInfo.title}</span>
            <span className="text-slate-400">({selectedInfo.chain})</span>
            {selectedInfo.directOwned ? (
              <span className="rounded-md bg-[#228a4e] px-2 py-0.5 font-semibold text-[#f6fff8]">
                Completed (owned)
              </span>
            ) : selectedInfo.autoCompleted ? (
              <span className="rounded-md border border-[#66e898] bg-[#228a4e] px-2 py-0.5 font-semibold text-[#f6fff8]">
                Completed (auto: later item owned)
              </span>
            ) : (
              <span className="rounded-md border border-[#2f5d75] bg-[#132b3c] px-2 py-0.5 text-cyan-100">
                Not owned
              </span>
            )}
          </div>
        ) : (
          <span className="text-slate-400">Select any item or amulet tier above to inspect or toggle.</span>
        )}

        <div className="flex items-center gap-4 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-[#66e898] bg-[#228a4e]" />
            Completed / auto-completed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-[#5cecff] bg-[#1c96b4]" />
            Endgame target
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-[#36b6d4] bg-[#1c88a2]" />
            Not owned
          </span>
        </div>
      </div>
    </div>
  );
}
