import type { Product } from '../types/shop';

export const products: Product[] = [
    {
        id: 1,
        title: 'Wireless Headphones',
        price: 79.99,
        category: 'Electronics',
        description: 'Lightweight over-ear Bluetooth headphones with 30h battery life.',
        image: 'https://placehold.co/300x200?text=Headphones',
    },
    {
        id: 2,
        title: 'Arabica Coffee Beans 500g',
        price: 16.5,
        category: 'Food & Drinks',
        description: 'Medium roast whole bean coffee with chocolate and caramel notes.',
        image: 'https://placehold.co/300x200?text=Coffee+Beans',
    },
    {
        id: 3,
        title: 'Mechanical Keyboard',
        price: 115,
        category: 'Electronics',
        description: 'Compact 75% keyboard with tactile switches and USB-C cable.',
        image: 'https://placehold.co/300x200?text=Keyboard',
    },
    {
        id: 4,
        title: 'Ceramic Mug',
        price: 14,
        category: 'Home',
        description: 'Minimalist matte stoneware mug, 350 ml.',
        image: 'https://placehold.co/300x200?text=Ceramic+Mug',
    },
    {
        id: 5,
        title: 'Matcha Green Tea',
        price: 22.99,
        category: 'Food & Drinks',
        description: 'Ceremonial grade Japanese matcha powder, 100g tin.',
        image: 'https://placehold.co/300x200?text=Matcha+Tea',
    },
    {
        id: 6,
        title: 'Desk Lamp',
        price: 45,
        category: 'Home',
        description: 'Adjustable LED desk lamp with warm and cool light modes.',
        image: 'https://placehold.co/300x200?text=Desk+Lamp',
    },
];