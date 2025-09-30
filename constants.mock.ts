import type { Product } from './types';

export const MENU_ITEMS_MOCK: Product[] = [
  {
    id: '1',
    name: 'Classic Titan Burger',
    description: 'A juicy 1/3 lb beef patty with cheddar cheese, lettuce, tomato, and our secret Titan sauce on a toasted brioche bun.',
    price: 12.50,
    imageUrl: 'https://picsum.photos/seed/burger1/600/400',
    category: 'Burger',
    customizationOptions: {
      title: 'Customize Your Burger',
      options: [
        { id: 'c1', name: 'Extra Patty', price: 4.00 },
        { id: 'c2', name: 'Add Bacon', price: 2.50 },
        { id: 'c3', name: 'No Onions', price: 0.00 },
        { id: 'c4', name: 'Add Avocado', price: 2.00 },
      ],
    },
  },
  {
    id: '2',
    name: 'Spicy Meteor Burger',
    description: 'Feel the heat with our pepper jack cheese, jalapeños, spicy aioli, and crispy onion straws.',
    price: 13.75,
    imageUrl: 'https://picsum.photos/seed/burger2/600/400',
    category: 'Burger',
  },
  {
    id: '3',
    name: 'The Nebula (Veggie)',
    description: 'A delicious house-made black bean and quinoa patty, topped with avocado, sprouts, and a cilantro-lime crema.',
    price: 11.95,
    imageUrl: 'https://picsum.photos/seed/burger3/600/400',
    category: 'Burger',
  },
  {
    id: '4',
    name: 'Galaxy Fries',
    description: 'Crispy golden fries tossed in a special blend of garlic, parsley, and parmesan cheese.',
    price: 5.50,
    imageUrl: 'https://picsum.photos/seed/fries1/600/400',
    category: 'Side',
  },
  {
    id: '5',
    name: 'Cosmic Onion Rings',
    description: 'Thick-cut onion rings, beer-battered and fried to perfection. Served with a side of zesty dipping sauce.',
    price: 6.75,
    imageUrl: 'https://picsum.photos/seed/rings1/600/400',
    category: 'Side',
  },
  {
    id: '6',
    name: 'Stardust Soda',
    description: 'Choose from a variety of classic craft sodas made with real cane sugar.',
    price: 3.50,
    imageUrl: 'https://picsum.photos/seed/soda1/600/400',
    category: 'Drink',
  },
   {
    id: '7',
    name: 'Supernova Shake',
    description: 'A rich and creamy milkshake, available in vanilla, chocolate, or strawberry. Topped with whipped cream.',
    price: 7.25,
    imageUrl: 'https://picsum.photos/seed/shake1/600/400',
    category: 'Drink',
  }
];
