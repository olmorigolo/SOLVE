
import { Recipe } from './types';

export const SOLVE_PRINCIPLES = [
  {
    letter: 'S',
    word: 'SEASONAL',
    description: 'Nature dictates the menu. We eat what is ripe, raw, and ready right now. Synchronizing our bodies with the planetary rhythm.',
    color: 'bg-[#fcfcfc]'
  },
  {
    letter: 'O',
    word: 'ORGANIC',
    description: 'Purity in every cell. We refuse synthetic interference. Soil health is human health. Untainted, as intended.',
    color: 'bg-white'
  },
  {
    letter: 'L',
    word: 'LOCAL',
    description: 'Shorten the distance. Support the hands that till the earth nearby. Biodiversity is our local defense.',
    color: 'bg-[#fcfcfc]'
  },
  {
    letter: 'V',
    word: 'VEGETARIAN',
    description: 'The plant kingdom is supreme. Respect for life. Energy harvested directly from the sun through chlorophyll.',
    color: 'bg-white'
  },
  {
    letter: 'E',
    word: 'EATING',
    description: 'The final act. A ritual of nourishment. Slow, conscious, and deliberate consumption as a political and spiritual act.',
    color: 'bg-[#1a1a1a] text-white'
  }
];

export const RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'ROASTED ROOT VEGETABLES',
    season: 'Autumn',
    description: 'Earthly delights from the soil. Deeply charred beets and heritage carrots finished with local apple cider vinegar and fresh thyme.',
    ingredients: [
      { category: 'Vegetables', items: ['3 Heritage Carrots', '2 Organic Beets'] },
      { category: 'Seasoning', items: ['2 tbsp Local Apple Cider Vinegar', '1 sprig Thyme', 'Flaky Maldon Salt'] }
    ],
    instructions: ['Preheat oven to 220C.', 'Clean and toss roots in high-quality cold-pressed oil.', 'Roast until skins blister and interiors are tender.', 'Finish with vinegar while steaming hot.'],
    imageUrl: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800',
    tags: ['Earthy', 'Rooted']
  },
  {
    id: '2',
    title: 'STEAMED GREEN ASPARAGUS',
    season: 'Spring',
    description: 'The first breath of spring. Young green shoots served with a pale lemon emulsion. Simplicity refined.',
    ingredients: [
      { category: 'Main', items: ['1 bunch Local Asparagus'] },
      { category: 'Lemon Emulsion', items: ['1 Organic Lemon', '3 tbsp Extra Virgin Olive Oil', 'White Pepper'] }
    ],
    instructions: ['Steam asparagus lightly for 3-4 minutes.', 'Whisk lemon juice and olive oil until an emulsion forms.', 'Drape sauce over tips and season sparingly.'],
    imageUrl: 'https://images.unsplash.com/photo-1515471209610-dae1c92d81da?auto=format&fit=crop&q=80&w=800',
    tags: ['Sophisticated', 'Light']
  },
  {
    id: '3',
    title: 'HEIRLOOM TOMATO SALAD',
    season: 'Summer',
    description: 'Sunlight captured in a bowl. A vibrant collection of heirloom tomatoes and wild herbs. A tribute to the high-summer sun.',
    ingredients: [
      { category: 'Salad', items: ['3 Heirloom Tomatoes', 'Wild Basil Leaves', 'Organic Peach Slices'] },
      { category: 'Finishing', items: ['Cold Pressed Oil', 'Sea Salt'] }
    ],
    instructions: ['Slice tomatoes at room temperature to preserve juices.', 'Tear herbs by hand to release essential oils.', 'Mingle with peach slices and allow to pool.'],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800',
    tags: ['Raw', 'Sun-soaked']
  },
  {
    id: '4',
    title: 'BLACK LENTIL AND MUSHROOM STEW',
    season: 'Winter',
    description: 'Nourishment for the soul. Dense, dark lentils and forest mushrooms. A meditative dish for the coldest nights.',
    ingredients: [
      { category: 'Stew Base', items: ['1 cup Black Lentils', 'Handful Dried Porcini'] },
      { category: 'Aromatics & Greens', items: ['2 cloves Local Garlic', 'Bunch Organic Kale'] }
    ],
    instructions: ['Simmer lentils with porcini broth until creamy.', 'Fold in kale at the very last moment to retain color.', 'Garnish with thinly sliced fried garlic.'],
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800',
    tags: ['Meditation', 'Warmth']
  }
];
