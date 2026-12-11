import type { MenuItem } from '../types/models';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plov-tashkent',
    name: 'Tashkent Plov',
    category: 'Main',
    priceUZS: 45000,
    prepMinutes: 60,
    description:
      'Slow-cooked fragrant rice with tender lamb, yellow carrots, chickpeas, and whole roasted garlic.',
    emoji: '🍲',
    image: require('../../assets/images/plov.jpg'),
  },
  {
    id: 'plov-samarqand',
    name: 'Samarqand Plov',
    category: 'Main',
    priceUZS: 48000,
    prepMinutes: 60,
    description:
      'Layered wedding-style plov with raisins, golden carrots, and juicy beef chunks.',
    emoji: '🍛',
    image: require('../../assets/images/plov.jpg'),
  },
  {
    id: 'lamb-shashlik',
    name: 'Lamb Shashlik',
    category: 'Main',
    priceUZS: 38000,
    prepMinutes: 25,
    description:
      'Charcoal-grilled lamb skewers marinated in cumin and onions, served with flatbread.',
    emoji: '🍢',
    image: require('../../assets/images/shashlik.jpg'),
  },
  {
    id: 'manti',
    name: 'Manti (5 pcs)',
    category: 'Main',
    priceUZS: 35000,
    prepMinutes: 30,
    description:
      'Hand-folded steamed dumplings filled with minced beef, onion, and black pepper.',
    emoji: '🥟',
    image: require('../../assets/images/manti.jpg'),
  },
  {
    id: 'achichuk-salad',
    name: 'Achichuk Salad',
    category: 'Salads',
    priceUZS: 15000,
    prepMinutes: 10,
    description:
      'Thinly sliced sweet Tashkent tomatoes, red onion, fresh basil, and mild green chili.',
    emoji: '🥗',
    image: require('../../assets/images/achichuk.jpg'),
  },
  {
    id: 'bahor-salad',
    name: 'Bahor Salad',
    category: 'Salads',
    priceUZS: 18000,
    prepMinutes: 10,
    description:
      'Crisp cucumbers, tomatoes, radishes, and dill with cold-pressed sunflower oil.',
    emoji: '🥒',
    image: require('../../assets/images/achichuk.jpg'),
  },
  {
    id: 'green-tea',
    name: 'Green Tea Pot',
    category: 'Drinks',
    priceUZS: 10000,
    prepMinutes: 5,
    description:
      'Classic Uzbek #95 green tea brewed fresh in a ceramic pot with lemon.',
    emoji: '🍵',
    image: require('../../assets/images/tea.jpg'),
  },
  {
    id: 'cherry-compote',
    name: 'Cherry Compote (1L)',
    category: 'Drinks',
    priceUZS: 20000,
    prepMinutes: 5,
    description:
      'Chilled homemade sour-cherry drink sweetened lightly for the whole family.',
    emoji: '🍒',
  },
];
