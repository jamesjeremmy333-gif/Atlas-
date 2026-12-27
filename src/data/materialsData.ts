export type SourceKind = 'Guaranteed' | 'Random' | 'Renewable' | 'One-time' | 'Seasonal';

export interface MaterialSource {
  key: string;
  kinds: SourceKind[];
  sources: string;
}

export interface PlanterDrop {
  planter: string;
  drop: string;
  fields: string[];
  cooldown: string;
}

export interface VerificationItem {
  planter: string;
  entry: string;
  status: string;
}

export interface PlanterInfo {
  name: string;
  nectarMultiplier: string;
  growthFields: string;
  spriteKey?: string;
}

export const MATERIAL_KINDS: SourceKind[] = [
  'Guaranteed',
  'Random',
  'Renewable',
  'One-time',
  'Seasonal',
];

// Directly from docs/material-sources.md
export const MATERIAL_SOURCES: MaterialSource[] = [
  { key: 'AntPass', kinds: ['Renewable', 'One-time'], sources: 'Free Ant Pass Dispenser (Ant Challenge), Ant Pass Shop, quest rewards.' },
  { key: 'Bitterberry', kinds: ['Random', 'Renewable'], sources: 'Puffshrooms; Mondo Chick; Pesticide Planter in Strawberry Field (100, 30 d); Pepper Patch planter harvests; Spider Field planter harvests.' },
  { key: 'BlueExtract', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Gifted Bucko Bee quests; Rhino Beetle; Memory Match; Hydroponic Planter; Hydroponic chain Blue Flower -> Bamboo -> Pine Tree -> Stump (100, 30 d).' },
  { key: 'Blueberry', kinds: ['Renewable'], sources: 'Blue Flower Field; Bamboo Field; Pine Tree Forest; Blueberry Dispenser (Blue HQ); Rhino Beetle; blue-field sprouts; blue-field planter harvests.' },
  { key: 'Box-O-Frogs', kinds: ['One-time', 'Seasonal'], sources: 'Quest rewards; seasonal rewards; promo codes.' },
  { key: 'CausticWax', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Plastic Planter in Rose Field; Candy Planter in Mountain Top; Red Clay and Blue Clay Planters in Clover Field; Tacky Planter in Bamboo Field; Heat-Treated and Hydroponic Planters in Coconut Field; Petal Planter in Dandelion Field; Pesticide Planter (?); Planter of Plenty (?).' },
  { key: 'CloudVial', kinds: ['Random', 'Renewable'], sources: 'Wild Windy Bee; Memory Match; quests; promo codes.' },
  { key: 'Coconut', kinds: ['Random', 'Renewable'], sources: 'Coconut Crab; Coconut Dispenser; Coconut Field tokens; Coconut Field sprouts; Cub Buddy; Memory Match; planters in the 35 Bee Zone.' },
  { key: 'ComfortingVial', kinds: ['Guaranteed'], sources: 'Nectar Condenser with Comforting Nectar.' },
  { key: 'DiamondEgg', kinds: ['One-time', 'Random'], sources: 'Black Bear questline; Ticket Tent; map treasure; rare boss rewards.' },
  { key: 'Enzymes', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Memory Match; Pineapple Patch sprouts; Pineapple Patch planters; Heat-Treated Planter; Heat-Treated chain Pineapple Patch x3 (100, 30 d).' },
  { key: 'FestiveBean', kinds: ['Seasonal'], sources: 'Festive Gift; Beesmas presents; seasonal quests; Beesmas packs.' },
  { key: 'FieldDice', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Black Bear quests; Brown Bear quests; Mondo Chick; Mythic Meteors; Memory Match; Tacky Planter; Petal Planter; promo codes.' },
  { key: 'Glitter', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Fireflies; Moon Sprouts; Spirit Bear quests; Memory Match; Mythic Meteors; Petal Planter; Petal Planter in Dandelion Field.' },
  { key: 'Glue', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Glue Dispenser; Gummy Sprout; Spider; Werewolf; King Beetle; Coconut Crab; Stump Snail; Armored Aphid; Puffshrooms; Robo Bear Challenge; Candy Planter; Candy chain Stump Field x3 (10, 7 d); Black Bear/Brown Bear/Science Bear quests; Memory Match; Dandelion/Pumpkin/Stump planters.' },
  { key: 'GoldEgg', kinds: ['One-time', 'Random'], sources: 'Ticket Tent; Black Bear quests; map treasures; rare mob rewards.' },
  { key: 'Gumdrops', kinds: ['Guaranteed', 'Random'], sources: 'Gumdrop Shop (3 per ticket); Blender (craft); Gummy Sprout; Memory Match; Mythic Meteors; Candy Planter; Stump Field planters; Planter of Plenty.' },
  { key: 'HardWax', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); rare Puffshrooms; planter rewards.' },
  { key: 'Honey', kinds: ['Guaranteed', 'Renewable'], sources: 'Hive conversion; instant conversion; honey tokens; Honey Dispenser; Honeystorm; quest rewards; challenge rewards.' },
  { key: 'Honeysuckle', kinds: ['Random', 'Renewable'], sources: 'Ladybug; planter harvests; Samovar; Winter Memory Match.' },
  { key: 'InvigoratingVial', kinds: ['Guaranteed'], sources: 'Nectar Condenser with Invigorating Nectar.' },
  { key: 'JellyBeans', kinds: ['Random', 'Renewable'], sources: 'Bear quests; Ant Challenge; Memory Match; Cub Buddy; Candy Planter; Petal Planter; Planter of Plenty.' },
  { key: 'LoadedDice', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Werewolf; Tunnel Bear; Puffshrooms; Tacky Planter in Mountain Top (1, 30 d); Petal Planter; Heat-Treated Planter in Mushroom Field (1, 1 d); Hydroponic Planter in Blue Flower Field (1, 1 d).' },
  { key: 'MagicBean', kinds: ['Guaranteed', 'Random'], sources: 'Magic Bean Shop (20 tickets); Robux Shop; Memory Match; quests; promo codes.' },
  { key: 'Marshmallow Bee', kinds: ['Random', 'Seasonal'], sources: 'Mondo Chick; quests; seasonal rewards; promo codes.' },
  { key: 'Micro-Converter', kinds: ['Random', 'Renewable'], sources: 'Mondo Chick; Memory Match; Blue Clay Planter in Spider Field (10-15); Planter of Plenty; quests; promo codes.' },
  { key: 'MoonCharm', kinds: ['Random', 'Renewable'], sources: 'Fireflies at night; Moon Sprouts; Blender (craft); Pineapple Patch planter harvests.' },
  { key: 'MotivatingVial', kinds: ['Guaranteed'], sources: 'Nectar Condenser with Motivating Nectar.' },
  { key: 'Neonberry', kinds: ['Random', 'Renewable'], sources: 'Puffshrooms; Pesticide Planter; Planter of Plenty; Pesticide chain Stump Field -> Mountain Top -> Coconut Field (25+).' },
  { key: 'NightBell', kinds: ['Random', 'Guaranteed'], sources: 'Robux Shop; Memory Match; Wind Shrine rewards; rare mob rewards.' },
  { key: 'Oil', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Memory Match; Sunflower Field sprouts; Sunflower Field planters; Paper Planter in Sunflower Field; Hydroponic Planter; Hydroponic chain Sunflower Field x3 (100, 30 d).' },
  { key: 'Pineapple', kinds: ['Random', 'Renewable'], sources: 'Pineapple Patch tokens; Pineapple Patch sprouts; Pineapple Patch planter harvests; Cub Buddy.' },
  { key: 'Present', kinds: ['Seasonal'], sources: 'Bee Bear quests; Beesmas activities.' },
  { key: 'PurplePotion', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Black Bear Mountain Mix quest; Tunnel Bear; King Beetle; Mythic Meteors; alternating red and blue fields with Red Clay or Tacky Planter.' },
  { key: 'RedExtract', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Gifted Riley Bee quests; Ladybug; Memory Match; Red Clay Planter; Heat-Treated Planter; Heat-Treated chain Mushroom -> Strawberry -> Rose -> Pepper Patch (100, 30 d).' },
  { key: 'RefreshingVial', kinds: ['Guaranteed'], sources: 'Nectar Condenser with Refreshing Nectar.' },
  { key: 'RoyalJelly', kinds: ['Guaranteed', 'Random'], sources: 'Royal Jelly Shop; Royal Jelly Dispensers; map treasures; quest rewards; Memory Match; mob rewards.' },
  { key: 'SatisfyingVial', kinds: ['Guaranteed'], sources: 'Nectar Condenser with Satisfying Nectar.' },
  { key: 'SmoothDice', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Mantis; King Beetle; Tacky Planter; Petal Planter.' },
  { key: 'SoftWax', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Puffshrooms; Red Clay Planter; Planter of Plenty; Mushroom Field planters.' },
  { key: 'SpiritPetal', kinds: ['One-time'], sources: 'Spirit Bear quests 10, 20 and 30.' },
  { key: 'StarJelly', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); boss rewards; map treasures; Memory Match; Petal Planter; Planter of Plenty; Petal Planter in white fields.' },
  { key: 'Stinger', kinds: ['Random', 'Renewable'], sources: 'Rogue Vicious Bee; Stinger Shop (10 tickets); Memory Match; Cactus Field planters; Rose Field planters; Red Clay chain Clover -> Spider -> Cactus (10, 14 d); Heat-Treated Planter in Cactus Field (10).' },
  { key: 'Strawberry', kinds: ['Renewable'], sources: 'Strawberry Field; Rose Field; Strawberry Dispenser (Red HQ); Ladybug; red-field sprouts; red-field planters; Heat-Treated Planter in Strawberry Field.' },
  { key: 'SunflowerSeed', kinds: ['Renewable'], sources: 'Sunflower Field tokens; Sunflower Field sprouts; Sunflower Field planters; Tacky Planter.' },
  { key: 'SuperSmoothie', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Tunnel Bear; Mythic Meteors; Diamond Aphid; Plastic Planter (?); Candy Planter (?); Petal Planter; Planter of Plenty in Bamboo Field (10, 30 d).' },
  { key: 'SwirledWax', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Epic Puffshrooms; Plastic (Coconut), Candy (Cactus), Red Clay (Sunflower / Pine Tree 7d), Blue Clay (Spider), Tacky (Pumpkin), Pesticide (Strawberry), Petal (Strawberry), Heat-Treated (Blue Flower), Hydroponic (Mushroom).' },
  { key: 'Ticket', kinds: ['Renewable'], sources: 'Ticket Shop; Wealth Clock; badges; Memory Match; Mythic Meteors; Honeystorm; Ticket Planter; quests; sprouts; mob rewards; Robux Shop.' },
  { key: 'Translator', kinds: ['One-time'], sources: 'Science Bear questline.' },
  { key: 'Treat', kinds: ['Guaranteed'], sources: 'Treat Shop; Treat Dispenser; quest rewards; Cub Buddy.' },
  { key: 'TropicalDrink', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Coconut Crab; Coconut Field tokens; Coconut Field sprouts; Coconut Field planters; Memory Match.' },
  { key: 'Turpentine', kinds: ['Guaranteed', 'Random'], sources: 'Blender (craft); Epic/Legendary/Mythic Puffshrooms; Robo Bear Challenge; rare planter rewards; Petal Planter; Planter of Plenty (?).' },
  { key: 'Whirligig', kinds: ['Random', 'Renewable'], sources: 'Rhino Beetle; Pine Tree Forest planter harvests.' },
];

// All 32 confirmed planter special drops from docs/material-sources.md
export const PLANTER_DROPS: PlanterDrop[] = [
  { planter: 'Plastic', drop: '1 Swirled Wax', fields: ['Coconut Field'], cooldown: '30 d' },
  { planter: 'Plastic', drop: '1 Caustic Wax', fields: ['Rose Field'], cooldown: '30 d' },
  { planter: 'Candy', drop: '10 Glue', fields: ['Stump Field', 'Stump Field', 'Stump Field'], cooldown: '7 d' },
  { planter: 'Candy', drop: '1 Swirled Wax', fields: ['Cactus Field'], cooldown: '30 d' },
  { planter: 'Candy', drop: '1 Caustic Wax', fields: ['Mountain Top Field'], cooldown: '30 d' },
  { planter: 'Red Clay', drop: '10 Stingers', fields: ['Clover Field', 'Spider Field', 'Cactus Field'], cooldown: '14 d' },
  { planter: 'Red Clay', drop: '1 Swirled Wax', fields: ['Sunflower Field'], cooldown: '30 d' },
  { planter: 'Red Clay', drop: '1 Caustic Wax', fields: ['Clover Field'], cooldown: '30 d' },
  { planter: 'Red Clay', drop: '1 Swirled Wax', fields: ['Pine Tree Forest'], cooldown: '7 d' },
  { planter: 'Blue Clay', drop: '1 Swirled Wax', fields: ['Spider Field'], cooldown: '30 d' },
  { planter: 'Blue Clay', drop: '1 Caustic Wax', fields: ['Clover Field'], cooldown: '30 d' },
  { planter: 'Blue Clay', drop: '10–15 Micro-Converters', fields: ['Spider Field'], cooldown: 'none listed' },
  { planter: 'Tacky', drop: '1 Loaded Dice', fields: ['Mountain Top Field'], cooldown: '30 d' },
  { planter: 'Tacky', drop: '1 Swirled Wax', fields: ['Pumpkin Patch'], cooldown: '30 d' },
  { planter: 'Tacky', drop: '1 Caustic Wax', fields: ['Bamboo Field'], cooldown: '30 d' },
  { planter: 'Pesticide', drop: '100 Bitterberries', fields: ['Strawberry Field'], cooldown: '30 d' },
  { planter: 'Pesticide', drop: '25+ Neonberries', fields: ['Stump Field', 'Mountain Top Field', 'Coconut Field'], cooldown: '7 d' },
  { planter: 'Pesticide', drop: '1 Swirled Wax', fields: ['Strawberry Field'], cooldown: '30 d' },
  { planter: 'Petal', drop: '1 Swirled Wax', fields: ['Strawberry Field'], cooldown: '30 d' },
  { planter: 'Petal', drop: '1 Caustic Wax', fields: ['Dandelion Field'], cooldown: '30 d' },
  { planter: 'Heat-Treated', drop: '100 Red Extract', fields: ['Mushroom Field', 'Strawberry Field', 'Rose Field', 'Pepper Patch'], cooldown: '30 d' },
  { planter: 'Heat-Treated', drop: '100 Enzymes', fields: ['Pineapple Patch', 'Pineapple Patch', 'Pineapple Patch'], cooldown: '30 d' },
  { planter: 'Heat-Treated', drop: '1 Loaded Dice', fields: ['Mushroom Field'], cooldown: '1 d' },
  { planter: 'Heat-Treated', drop: '1 Swirled Wax', fields: ['Blue Flower Field'], cooldown: '30 d' },
  { planter: 'Heat-Treated', drop: '1 Caustic Wax', fields: ['Coconut Field'], cooldown: '30 d' },
  { planter: 'Heat-Treated', drop: '10 Stingers', fields: ['Cactus Field'], cooldown: 'none listed' },
  { planter: 'Hydroponic', drop: '100 Blue Extract', fields: ['Blue Flower Field', 'Bamboo Field', 'Pine Tree Forest', 'Stump Field'], cooldown: '30 d' },
  { planter: 'Hydroponic', drop: '100 Oil', fields: ['Sunflower Field', 'Sunflower Field', 'Sunflower Field'], cooldown: '30 d' },
  { planter: 'Hydroponic', drop: '1 Loaded Dice', fields: ['Blue Flower Field'], cooldown: '1 d' },
  { planter: 'Hydroponic', drop: '1 Swirled Wax', fields: ['Mushroom Field'], cooldown: '30 d' },
  { planter: 'Hydroponic', drop: '1 Caustic Wax', fields: ['Coconut Field'], cooldown: '30 d' },
  { planter: 'The Planter Of Plenty', drop: '10 Super Smoothie', fields: ['Bamboo Field'], cooldown: '30 d' },
];

export const NEEDS_VERIFICATION: VerificationItem[] = [
  { planter: 'Candy', entry: 'Super Smoothie, 1–3, rare drop', status: 'Not in tracker' },
  { planter: 'Plastic', entry: 'Super Smoothie, 1, random field', status: 'Not in tracker' },
  { planter: 'Petal', entry: 'Glitter, 10, Dandelion Field', status: 'Not in tracker' },
  { planter: 'Petal', entry: 'Star Jelly, 10, white field', status: 'Not in tracker' },
  { planter: 'Planter of Plenty', entry: 'Turpentine, 10% generic drop', status: 'Not in tracker' },
  { planter: 'Pesticide', entry: 'Caustic Wax', status: 'Not in tracker' },
  { planter: 'Tacky', entry: 'Loaded Dice 1–2', status: 'Tracker says 1' },
];

// From docs/mechanics/planters.md
export const PLANTER_INFO: PlanterInfo[] = [
  { name: 'Plastic Planter', nectarMultiplier: 'all ×1', growthFields: 'none', spriteKey: 'PlasticPlanter' },
  { name: 'Ticket Planter', nectarMultiplier: 'all ×2', growthFields: 'none' },
  { name: 'Sticker Planter', nectarMultiplier: 'all ×2', growthFields: 'none' },
  { name: 'Festive Planter', nectarMultiplier: 'all ×3', growthFields: 'none' },
  { name: 'Candy Planter', nectarMultiplier: 'Motivating ×1.2', growthFields: 'Coconut, Strawberry, Pineapple ×1.25', spriteKey: 'CandyPlanter' },
  { name: 'Red Clay', nectarMultiplier: 'Invigorating ×1.2, Satisfying ×1.2', growthFields: 'Pepper, Rose, Strawberry, Mushroom ×1.25', spriteKey: 'Red ClayPlanter' },
  { name: 'Blue Clay', nectarMultiplier: 'Refreshing ×1.2, Comforting ×1.2', growthFields: 'Blue Flower, Pine Tree, Stump, Bamboo ×1.25', spriteKey: 'Blue ClayPlanter' },
  { name: 'Tacky', nectarMultiplier: 'Satisfying ×1.25, Comforting ×1.25', growthFields: 'Sunflower, Mushroom, Dandelion, Clover, Blue Flower ×1.25', spriteKey: 'TackyPlanter' },
  { name: 'Pesticide', nectarMultiplier: 'Motivating ×1.3, Satisfying ×1.3', growthFields: 'Strawberry, Spider, Bamboo ×1.3', spriteKey: 'PesticidePlanter' },
  { name: 'Hydroponic', nectarMultiplier: 'Refreshing ×1.4, Comforting ×1.4', growthFields: 'Blue Flower, Pine Tree, Stump, Bamboo ×1.5', spriteKey: 'HydroponicPlanter' },
  { name: 'Heat-Treated', nectarMultiplier: 'Invigorating ×1.4, Motivating ×1.4', growthFields: 'Pepper, Rose, Strawberry, Mushroom ×1.5', spriteKey: 'Heat-TreatedPlanter' },
  { name: 'Petal', nectarMultiplier: 'Satisfying ×1.5, Comforting ×1.5', growthFields: 'Sunflower, Dandelion, Spider, Pineapple, Coconut ×1.5', spriteKey: 'PetalPlanter' },
  { name: 'The Planter Of Plenty', nectarMultiplier: 'all ×1.5', growthFields: 'Mountain Top, Coconut, Pepper, Stump ×1.5', spriteKey: 'PlentyPlanter' },
];
