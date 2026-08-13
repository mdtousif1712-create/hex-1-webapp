import { imagePresets } from './images';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  hoverImage: string;
  isNew?: boolean;
};

export type Collection = {
  title: string;
  description: string;
  image: string;
  href: string;
};

const productImage = (photoId: string, width = 1200, height = 1500) =>
  `https://images.unsplash.com/${photoId}?ixlib=rb-4.0.3&w=${width}&h=${height}${imagePresets.portrait}`;

export const collections: Collection[] = [
  {
    title: 'Nocturne Leather',
    description: 'Architectural bags in black calfskin and brushed palladium.',
    image: productImage('photo-1591561954557-26941169b49e', 1400, 1700),
    href: '#products'
  },
  {
    title: 'Silk After Dark',
    description: 'Fluid scarves, shirts, and evening layers cut for movement.',
    image: productImage('photo-1509631179647-0177331693ae', 1400, 1700),
    href: '#lookbook'
  },
  {
    title: 'Private Fragrance',
    description: 'Mineral, amber, and iris compositions in collectible flacons.',
    image: productImage('photo-1592945403244-b3fbafd7f539', 1400, 1700),
    href: '#story'
  },
  {
    title: 'Travel Objects',
    description: 'Small rituals for departure lounges, night trains, and hotels.',
    image: productImage('photo-1500530855697-b586d89ba3ee', 1400, 1700),
    href: '#story'
  }
];

export const products: Product[] = [
  {
    id: 'mn-01',
    name: 'black shoulder bag',
    category: 'Shoulder Bags',
    price: '₹ 1,299',
    image: '/products/hex ps 1.png',
    hoverImage: '/products/hex ps 1.png',
    isNew: true
  },
  {
    id: 'mn-02',
    name: 'yellow barrel bag',
    category: 'Sling Bags',
    price: '₹ 899',
    image: '/products/hex ps 2.png',
    hoverImage: '/products/hex ps 2.png'
  },
  {
    id: 'mn-03',
    name: 'black travel duffel',
    category: 'Duffel Bags',
    price: '₹ 1,850',
    image: '/products/hex ps 3.png',
    hoverImage: '/products/hex ps 3.png',
    isNew: true
  },
  {
    id: 'mn-04',
    name: 'red signature box',
    category: 'Accessories',
    price: '₹ 1,150',
    image: '/products/hex ps 4.png',
    hoverImage: '/products/hex ps 4.png'
  },
  {
    id: 'mn-05',
    name: 'aluminum briefcase',
    category: 'Briefcases',
    price: '₹ 1,699',
    image: '/products/hex ps 5.png',
    hoverImage: '/products/hex ps 5.png'
  },
  {
    id: 'mn-06',
    name: 'black leather tote',
    category: 'Tote Bags',
    price: '₹ 1,099',
    image: '/products/hex ps 6.png',
    hoverImage: '/products/hex ps 6.png'
  },
  {
    id: 'mn-07',
    name: 'vintage travel trunk',
    category: 'Travel Bags',
    price: '₹ 2,499',
    image: '/products/hex ps 7.png',
    hoverImage: '/products/hex ps 7.png'
  },
  {
    id: 'mn-08',
    name: 'classic brown handbag',
    category: "Women's Handbags",
    price: '₹ 599',
    image: '/hex ps 8.png',
    hoverImage: '/hex ps 8.png'
  }
];

export const timeline = [
  { year: '1908', event: 'A leather workshop opens beneath the old glass arcade.' },
  { year: '1957', event: 'The first travel trunk is commissioned for a midnight rail crossing.' },
  { year: '1989', event: 'Tailoring and perfume enter the house language.' },
  { year: 'Today', event: 'The atelier works in small editions with a focus on material ritual.' }
];
