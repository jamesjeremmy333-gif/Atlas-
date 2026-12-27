import { NectarName } from './atlasData';

export interface NectarBuffSpec {
  label: string;
  min: number;
  max: number;
  unit: 'x' | '%';
}

export interface NectarSpec {
  name: NectarName;
  accent: string;
  fields: string[];
  buffs: NectarBuffSpec[];
}

// Directly from docs/mechanics/nectar.md (Wiki)
export const NECTAR_SPECS: NectarSpec[] = [
  {
    name: 'Comforting',
    accent: '#60a5fa',
    fields: ['Dandelion', 'Bamboo', 'Pine Tree Forest'],
    buffs: [
      { label: 'Colorless Bee Convert Rate', min: 1.2, max: 2.0, unit: 'x' },
      { label: 'Blue Pollen', min: 1.1, max: 1.5, unit: 'x' },
      { label: 'Convert Rate At Hive', min: 1.1, max: 2.0, unit: 'x' },
      { label: 'Honey Per Pollen', min: 1.01, max: 1.05, unit: 'x' },
    ],
  },
  {
    name: 'Motivating',
    accent: '#c084fc',
    fields: ['Mushroom', 'Spider', 'Stump', 'Rose'],
    buffs: [
      { label: 'Convert Rate', min: 1.1, max: 1.5, unit: 'x' },
      { label: 'Blue Pollen', min: 1.1, max: 1.5, unit: 'x' },
      { label: 'Bee Ability Rate', min: 1, max: 5, unit: '%' },
      { label: 'Honey Per Pollen', min: 1.01, max: 1.05, unit: 'x' },
    ],
  },
  {
    name: 'Satisfying',
    accent: '#f472b6',
    fields: ['Sunflower', 'Pineapple', 'Pumpkin'],
    buffs: [
      { label: 'Red Convert Rate', min: 1.2, max: 2.0, unit: 'x' },
      { label: 'White Pollen', min: 1.2, max: 2.0, unit: 'x' },
      { label: 'Honey at Hive', min: 1.05, max: 1.5, unit: 'x' },
      { label: 'Honey Per Pollen', min: 1.01, max: 1.05, unit: 'x' },
    ],
  },
  {
    name: 'Refreshing',
    accent: '#34d399',
    fields: ['Blue Flower', 'Strawberry', 'Coconut'],
    buffs: [
      { label: 'Blue Convert Rate', min: 1.2, max: 2.0, unit: 'x' },
      { label: 'Red Pollen', min: 1.1, max: 1.5, unit: 'x' },
      { label: 'Unique Instant Conversion', min: 5, max: 20, unit: '%' },
      { label: 'Honey Per Pollen', min: 1.01, max: 1.05, unit: 'x' },
    ],
  },
  {
    name: 'Invigorating',
    accent: '#fb7185',
    fields: ['Clover', 'Cactus', 'Mountain Top', 'Pepper'],
    buffs: [
      { label: 'Convert Rate', min: 1.1, max: 1.5, unit: 'x' },
      { label: 'Red Pollen', min: 1.1, max: 1.5, unit: 'x' },
      { label: 'Bee Attack', min: 1.02, max: 1.1, unit: 'x' },
      { label: 'Honey Per Pollen', min: 1.01, max: 1.05, unit: 'x' },
    ],
  },
];

// Directly from docs/mechanics/probabilities.md (Wiki)
export interface ProbabilityPreset {
  label: string;
  p: number;
  note: string;
}

export const PROBABILITY_PRESETS: ProbabilityPreset[] = [
  { label: 'Gifted from Royal Jelly / egg', p: 1 / 250, note: '0.4% (1/250)' },
  { label: 'Gifted from fav treat (Rare)', p: 1 / 8000, note: '0.0125% (1/8,000)' },
  { label: 'Gifted from fav treat (Epic)', p: 1 / 10000, note: '0.01% (1/10,000)' },
  { label: 'Gifted from fav treat (Common/Leg)', p: 1 / 12000, note: '0.0083% (1/12,000)' },
  { label: 'Gifted from fav treat (Mythic)', p: 1 / 24000, note: '0.00417% (1/24,000)' },
  { label: 'Gifted from Gingerbread Bear', p: 0.01, note: '1% (1/100)' },
  { label: 'Gifted from Aged Gingerbread Bear', p: 0.011, note: '1.1% (~1/91)' },
  { label: 'Mutation from Bitterberry', p: 0.001, note: '0.1%' },
  { label: 'Mutation from Bitterberry (radioactive)', p: 0.01, note: '1%' },
  { label: 'Mutation from RJ / Star Jelly', p: 0.0002, note: '0.02%' },
  { label: 'Mutation from RJ / Star Jelly (radioactive)', p: 0.01, note: '1%' },
  { label: 'Mutation from special treat', p: 0.00004, note: '0.004%' },
];

// Directly from docs/mechanics/bond-levels.md (Wiki rows 1-8 and 25; middle rows marked unknown)
export const BOND_THRESHOLDS: Array<{ level: number; bond: number | null; note?: string }> = [
  { level: 1, bond: 0 },
  { level: 2, bond: 10 },
  { level: 3, bond: 40 },
  { level: 4, bond: 200 },
  { level: 5, bond: 750 },
  { level: 6, bond: 4000 },
  { level: 7, bond: 15000 },
  { level: 8, bond: 60000 },
  { level: 25, bond: 9000000000000000, note: 'Levels 9–24 omitted in repo docs (client LvlToTotalBond)' },
];

export const NECTAR_PRESETS: Record<'Blue' | 'Red' | 'White', NectarName[]> = {
  Blue: ['Comforting', 'Satisfying', 'Motivating', 'Refreshing', 'Invigorating'],
  Red: ['Refreshing', 'Invigorating', 'Motivating', 'Comforting', 'Satisfying'],
  White: ['Satisfying', 'Invigorating', 'Motivating', 'Refreshing', 'Comforting'],
};

export function calcNectarBuff(min: number, max: number, secondsLeft: number): number {
  const clamped = Math.max(0, Math.min(86400, secondsLeft));
  const value = min + (max - min) * Math.pow(clamped / 86400, 0.7);
  return Math.round(value * 1000) / 1000;
}
