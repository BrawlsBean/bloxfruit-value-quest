export interface FruitData {
  id: string;
  name: string;
  value: number;
  type: 'common' | 'uncommon' | 'rare' | 'legendary' | 'mythical';
  description: string;
  imageUrl?: string;
  awakened?: boolean;
}

export const fruitTypes = ['common', 'uncommon', 'rare', 'legendary', 'mythical'] as const;

export const fruitRarityColors = {
  common: 'bg-gray-200 text-gray-800',
  uncommon: 'bg-green-100 text-green-800',
  rare: 'bg-blue-100 text-blue-800',
  legendary: 'bg-purple-100 text-purple-800',
  mythical: 'bg-orange-100 text-orange-800',
};

export const fruitRarityValues = {
  common: 1,
  uncommon: 2,
  rare: 3,
  legendary: 4,
  mythical: 5,
};

// All fruits data with values
export const fruitsData: FruitData[] = [
  {
    id: 'bomb',
    name: 'Bomb',
    value: 500000,
    type: 'common',
    description: 'Allows the user to create and control explosions.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/d/d0/BombFruit.png',
  },
  {
    id: 'spike',
    name: 'Spike',
    value: 700000,
    type: 'common',
    description: 'Transforms the user\'s body into spikes.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/1/17/SpikeFruit.png',
  },
  {
    id: 'chop',
    name: 'Chop',
    value: 650000,
    type: 'common',
    description: 'Allows the user to create slashing attacks.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/2/25/ChopFruit.png',
  },
  {
    id: 'spring',
    name: 'Spring',
    value: 650000,
    type: 'common',
    description: 'Turns the user\'s limbs into springs.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/1/11/SpringFruit.png',
  },
  {
    id: 'kilo',
    name: 'Kilo',
    value: 650000,
    type: 'common',
    description: 'Allows the user to increase or decrease their weight.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/0a/KiloFruit.png',
  },
  {
    id: 'smoke',
    name: 'Smoke',
    value: 1000000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into smoke.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/0e/SmokeFruit.png',
  },
  {
    id: 'spin',
    name: 'Spin',
    value: 1000000,
    type: 'uncommon',
    description: 'Allows the user to create and control spinning objects.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/a/a7/SpinFruit.png',
  },
  {
    id: 'flame',
    name: 'Flame',
    value: 2400000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into fire.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/c/ce/FlameFruit.png',
  },
  {
    id: 'bird-falcon',
    name: 'Bird: Falcon',
    value: 1800000,
    type: 'uncommon',
    description: 'Transforms the user into a falcon.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/e/e7/FalconFruit.png',
  },
  {
    id: 'ice',
    name: 'Ice',
    value: 2100000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into ice.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/c/cd/IceFruit.png',
  },
  {
    id: 'sand',
    name: 'Sand',
    value: 1900000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into sand.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/0b/SandFruit.png',
  },
  {
    id: 'dark',
    name: 'Dark',
    value: 2500000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into darkness.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/0c/DarkFruit.png',
  },
  {
    id: 'diamond',
    name: 'Diamond',
    value: 3000000,
    type: 'rare',
    description: 'Transforms the user\'s body into diamond.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/0d/DiamondFruit.png',
  },
  {
    id: 'light',
    name: 'Light',
    value: 3500000,
    type: 'rare',
    description: 'Transforms the user\'s body into light.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/0e/LightFruit.png',
  },
  {
    id: 'rubber',
    name: 'Rubber',
    value: 3200000,
    type: 'rare',
    description: 'Transforms the user\'s body into rubber.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/0f/RubberFruit.png',
  },
  {
    id: 'barrier',
    name: 'Barrier',
    value: 3500000,
    type: 'rare',
    description: 'Allows the user to create barriers.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/10/BarrierFruit.png',
  },
  {
    id: 'ghost',
    name: 'Ghost',
    value: 3300000,
    type: 'rare',
    description: 'Allows the user to transform into a ghost.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/11/GhostFruit.png',
  },
  {
    id: 'magma',
    name: 'Magma',
    value: 3500000,
    type: 'rare',
    description: 'Transforms the user\'s body into magma.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/12/MagmaFruit.png',
  },
  {
    id: 'quake',
    name: 'Quake',
    value: 4500000,
    type: 'legendary',
    description: 'Allows the user to create earthquakes.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/13/QuakeFruit.png',
  },
  {
    id: 'buddha',
    name: 'Buddha',
    value: 5000000,
    type: 'legendary',
    description: 'Transforms the user into a giant Buddha statue.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/14/BuddhaFruit.png',
  },
  {
    id: 'love',
    name: 'Love',
    value: 4500000,
    type: 'legendary',
    description: 'Allows the user to manipulate emotions.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/15/LoveFruit.png',
  },
  {
    id: 'spider',
    name: 'Spider',
    value: 4500000,
    type: 'legendary',
    description: 'Gives the user spider-like abilities.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/16/SpiderFruit.png',
  },
  {
    id: 'sound',
    name: 'Sound',
    value: 4500000,
    type: 'legendary',
    description: 'Allows the user to create and control sound waves.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/17/SoundFruit.png',
  },
  {
    id: 'phoenix',
    name: 'Phoenix',
    value: 6500000,
    type: 'mythical',
    description: 'Transforms the user into a phoenix.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/18/PhoenixFruit.png',
  },
  {
    id: 'portal',
    name: 'Portal',
    value: 7000000,
    type: 'mythical',
    description: 'Allows the user to create portals.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/19/PortalFruit.png',
  },
  {
    id: 'rumble',
    name: 'Rumble',
    value: 6800000,
    type: 'mythical',
    description: 'Allows the user to create and control electricity.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/1a/RumbleFruit.png',
  },
  {
    id: 'paw',
    name: 'Paw',
    value: 7000000,
    type: 'mythical',
    description: 'Allows the user to create paw-shaped attacks.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/1b/PawFruit.png',
  },
  {
    id: 'gravity',
    name: 'Gravity',
    value: 7500000,
    type: 'mythical',
    description: 'Allows the user to manipulate gravity.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/1c/GravityFruit.png',
  },
  {
    id: 'dough',
    name: 'Dough',
    value: 8000000,
    type: 'mythical',
    description: 'Transforms the user\'s body into dough.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/1d/DoughFruit.png',
  },
  {
    id: 'shadow',
    name: 'Shadow',
    value: 7800000,
    type: 'mythical',
    description: 'Allows the user to manipulate shadows.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/1e/ShadowFruit.png',
  },
  {
    id: 'venom',
    name: 'Venom',
    value: 9000000,
    type: 'mythical',
    description: 'Transforms the user\'s body into poison.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/1f/VenomFruit.png',
  },
  {
    id: 'control',
    name: 'Control',
    value: 9500000,
    type: 'mythical',
    description: 'Allows the user to control objects and people.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/20/ControlFruit.png',
  },
  {
    id: 'spirit',
    name: 'Spirit',
    value: 9200000,
    type: 'mythical',
    description: 'Allows the user to manipulate souls.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/21/SpiritFruit.png',
  },
  {
    id: 'dragon',
    name: 'Dragon',
    value: 10000000,
    type: 'mythical',
    description: 'Transforms the user into a dragon.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/22/DragonFruit.png',
  },
  {
    id: 'leopard',
    name: 'Leopard',
    value: 12000000,
    type: 'mythical',
    description: 'Transforms the user into a leopard.',
    imageUrl: 'https://static.wikia.nocookie.net/roblox-blox-piece/images/0/23/LeopardFruit.png',
  },
];

// Helper function to get fruit by ID
export const getFruitById = (id: string): FruitData | undefined => {
  return fruitsData.find(fruit => fruit.id === id);
};

// Helper function to get fruits by type
export const getFruitsByType = (type: FruitData['type']): FruitData[] => {
  return fruitsData.filter(fruit => fruit.type === type);
};

// Helper function to get all fruits sorted by value
export const getAllFruitsSortedByValue = (): FruitData[] => {
  return [...fruitsData].sort((a, b) => b.value - a.value);
};
