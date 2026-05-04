export type Category = 'Clothes' | 'Bags' | 'Shoes' | 'Accessories';
export type Gender = 'Men' | 'Women' | 'Unisex';
export type AgeGroup = 'Children' | 'Teenagers' | 'Adults';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: '₦';
  images: string[];
  category: Category;
  gender: Gender;
  ageGroup: AgeGroup[];
  sizes: string[];
  colors: string[];
  isFeatured: boolean;
  isNewArrival: boolean;
  stock: number;
}

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Luxury Velvet Evening Gown',
    description: 'An elegant velvet evening gown perfect for premium events. Designed with a timeless silhouette and premium fabric finish.',
    price: 135000,
    currency: '₦',
    images: ['https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=800'],
    category: 'Clothes',
    gender: 'Women',
    ageGroup: ['Adults'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Deep Pink', 'Black', 'Royal Blue'],
    isFeatured: true,
    isNewArrival: true,
    stock: 12
  },
  {
    id: 'p2',
    name: 'Classic Leather Briefcase',
    description: 'For the modern businessman. Features handcrafted genuine leather with solid brass fittings.',
    price: 85000,
    currency: '₦',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800'],
    category: 'Bags',
    gender: 'Men',
    ageGroup: ['Adults'],
    sizes: ['Standard'],
    colors: ['Brown', 'Black'],
    isFeatured: true,
    isNewArrival: false,
    stock: 5
  },
  {
    id: 'p3',
    name: 'Kids Royal Agbada Set',
    description: 'Traditional yet modern two-piece set for cultural events. Soft, breathable cotton perfect for kids.',
    price: 25000,
    currency: '₦',
    images: ['https://images.unsplash.com/photo-1519238263530-99abad674e40?auto=format&fit=crop&q=80&w=800'],
    category: 'Clothes',
    gender: 'Men',
    ageGroup: ['Children', 'Teenagers'],
    sizes: ['4Y', '6Y', '8Y', '10Y'],
    colors: ['White', 'Royal Blue', 'Gold'],
    isFeatured: false,
    isNewArrival: true,
    stock: 20
  },
  {
    id: 'p4',
    name: 'Gold-Plated Signature Watch',
    description: 'A luxurious timepiece combining modern aesthetics with classic craftsmanship.',
    price: 155000,
    currency: '₦',
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800'],
    category: 'Accessories',
    gender: 'Unisex',
    ageGroup: ['Adults'],
    sizes: ['One Size'],
    colors: ['Gold', 'Silver'],
    isFeatured: true,
    isNewArrival: false,
    stock: 8
  },
  {
    id: 'p5',
    name: 'Stiletto Office Heels',
    description: 'Command the boardroom with these elegant, comfortable office heels.',
    price: 45000,
    currency: '₦',
    images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800'],
    category: 'Shoes',
    gender: 'Women',
    ageGroup: ['Adults'],
    sizes: ['37', '38', '39', '40', '41'],
    colors: ['Black', 'Nude'],
    isFeatured: false,
    isNewArrival: true,
    stock: 15
  },
  {
    id: 'p6',
    name: 'Designer Tote Bag',
    description: 'Spacious and stylish, perfect for daily use or travel.',
    price: 62000,
    currency: '₦',
    images: ['https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800'],
    category: 'Bags',
    gender: 'Women',
    ageGroup: ['Adults', 'Teenagers'],
    sizes: ['Large'],
    colors: ['Deep Pink', 'White'],
    isFeatured: false,
    isNewArrival: false,
    stock: 25
  }
];
