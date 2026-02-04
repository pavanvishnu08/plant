export enum PlantType {
  Indoor = 'Indoor',
  Outdoor = 'Outdoor',
  Exotic = 'Exotic',
  Pots = 'Pots',
  Tools = 'Tools'
}

export enum LightRequirement {
  Low = 'Low',
  Medium = 'Medium',
  Bright = 'Bright',
  None = 'None' // For tools/pots
}

export enum Difficulty {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Expert = 'Expert',
  None = 'None'
}

export interface Product {
  id: string;
  name: string;
  category: PlantType;
  price: number;
  description: string;
  images: string[];
  stock: number;
  rating: number;
  care: {
    water: string;
    sunlight: LightRequirement;
    temperature: string;
    difficulty: Difficulty;
  };
  features: string[]; // e.g. "Pet-friendly", "Air-purifying"
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  wishlist: string[];
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  shippingAddress: Address;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}
