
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
  },
  {
    id: 'spike',
    name: 'Spike',
    value: 700000,
    type: 'common',
    description: 'Transforms the user\'s body into spikes.',
  },
  {
    id: 'chop',
    name: 'Chop',
    value: 650000,
    type: 'common',
    description: 'Allows the user to create slashing attacks.',
  },
  {
    id: 'spring',
    name: 'Spring',
    value: 650000,
    type: 'common',
    description: 'Turns the user\'s limbs into springs.',
  },
  {
    id: 'kilo',
    name: 'Kilo',
    value: 650000,
    type: 'common',
    description: 'Allows the user to increase or decrease their weight.',
  },
  {
    id: 'smoke',
    name: 'Smoke',
    value: 1000000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into smoke.',
  },
  {
    id: 'spin',
    name: 'Spin',
    value: 1000000,
    type: 'uncommon',
    description: 'Allows the user to create and control spinning objects.',
  },
  {
    id: 'flame',
    name: 'Flame',
    value: 2400000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into fire.',
  },
  {
    id: 'bird-falcon',
    name: 'Bird: Falcon',
    value: 1800000,
    type: 'uncommon',
    description: 'Transforms the user into a falcon.',
  },
  {
    id: 'ice',
    name: 'Ice',
    value: 2100000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into ice.',
  },
  {
    id: 'sand',
    name: 'Sand',
    value: 1900000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into sand.',
  },
  {
    id: 'dark',
    name: 'Dark',
    value: 2500000,
    type: 'uncommon',
    description: 'Transforms the user\'s body into darkness.',
  },
  {
    id: 'diamond',
    name: 'Diamond',
    value: 3000000,
    type: 'rare',
    description: 'Transforms the user\'s body into diamond.',
  },
  {
    id: 'light',
    name: 'Light',
    value: 3500000,
    type: 'rare',
    description: 'Transforms the user\'s body into light.',
  },
  {
    id: 'rubber',
    name: 'Rubber',
    value: 3200000,
    type: 'rare',
    description: 'Transforms the user\'s body into rubber.',
  },
  {
    id: 'barrier',
    name: 'Barrier',
    value: 3500000,
    type: 'rare',
    description: 'Allows the user to create barriers.',
  },
  {
    id: 'ghost',
    name: 'Ghost',
    value: 3300000,
    type: 'rare',
    description: 'Allows the user to transform into a ghost.',
  },
  {
    id: 'magma',
    name: 'Magma',
    value: 3500000,
    type: 'rare',
    description: 'Transforms the user\'s body into magma.',
  },
  {
    id: 'quake',
    name: 'Quake',
    value: 4500000,
    type: 'legendary',
    description: 'Allows the user to create earthquakes.',
  },
  {
    id: 'buddha',
    name: 'Buddha',
    value: 5000000,
    type: 'legendary',
    description: 'Transforms the user into a giant Buddha statue.',
  },
  {
    id: 'love',
    name: 'Love',
    value: 4500000,
    type: 'legendary',
    description: 'Allows the user to manipulate emotions.',
  },
  {
    id: 'spider',
    name: 'Spider',
    value: 4500000,
    type: 'legendary',
    description: 'Gives the user spider-like abilities.',
  },
  {
    id: 'sound',
    name: 'Sound',
    value: 4500000,
    type: 'legendary',
    description: 'Allows the user to create and control sound waves.',
  },
  {
    id: 'phoenix',
    name: 'Phoenix',
    value: 6500000,
    type: 'mythical',
    description: 'Transforms the user into a phoenix.',
  },
  {
    id: 'portal',
    name: 'Portal',
    value: 7000000,
    type: 'mythical',
    description: 'Allows the user to create portals.',
  },
  {
    id: 'rumble',
    name: 'Rumble',
    value: 6800000,
    type: 'mythical',
    description: 'Allows the user to create and control electricity.',
  },
  {
    id: 'paw',
    name: 'Paw',
    value: 7000000,
    type: 'mythical',
    description: 'Allows the user to create paw-shaped attacks.',
  },
  {
    id: 'gravity',
    name: 'Gravity',
    value: 7500000,
    type: 'mythical',
    description: 'Allows the user to manipulate gravity.',
  },
  {
    id: 'dough',
    name: 'Dough',
    value: 8000000,
    type: 'mythical',
    description: 'Transforms the user\'s body into dough.',
  },
  {
    id: 'shadow',
    name: 'Shadow',
    value: 7800000,
    type: 'mythical',
    description: 'Allows the user to manipulate shadows.',
  },
  {
    id: 'venom',
    name: 'Venom',
    value: 9000000,
    type: 'mythical',
    description: 'Transforms the user\'s body into poison.',
  },
  {
    id: 'control',
    name: 'Control',
    value: 9500000,
    type: 'mythical',
    description: 'Allows the user to control objects and people.',
  },
  {
    id: 'spirit',
    name: 'Spirit',
    value: 9200000,
    type: 'mythical',
    description: 'Allows the user to manipulate souls.',
  },
  {
    id: 'dragon',
    name: 'Dragon',
    value: 10000000,
    type: 'mythical',
    description: 'Transforms the user into a dragon.',
  },
  {
    id: 'leopard',
    name: 'Leopard',
    value: 12000000,
    type: 'mythical',
    description: 'Transforms the user into a leopard.',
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
