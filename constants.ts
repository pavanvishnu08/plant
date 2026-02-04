import { Difficulty, LightRequirement, PlantType, Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    category: PlantType.Indoor,
    price: 45.00,
    description: 'The Swiss Cheese Plant is famous for its quirky natural leaf holes. It adds a tropical feel to any room.',
    images: [
      'https://loremflickr.com/800/800/monstera,plant?lock=1',
      'https://loremflickr.com/800/800/monstera,leaf?lock=101'
    ],
    stock: 20,
    rating: 4.8,
    care: {
      water: 'Every 1-2 weeks',
      sunlight: LightRequirement.Medium,
      temperature: '65-85°F',
      difficulty: Difficulty.Beginner
    },
    features: ['Air-purifying']
  },
  {
    id: '2',
    name: 'Fiddle Leaf Fig',
    category: PlantType.Indoor,
    price: 65.00,
    description: 'Popular for its broad, violin-shaped leaves and tall growth. A statement piece for your living room.',
    images: [
      'https://loremflickr.com/800/800/fiddle-leaf-fig?lock=2',
      'https://loremflickr.com/800/800/plant,indoor?lock=102'
    ],
    stock: 12,
    rating: 4.5,
    care: {
      water: 'Weekly',
      sunlight: LightRequirement.Bright,
      temperature: '60-75°F',
      difficulty: Difficulty.Intermediate
    },
    features: ['Air-purifying']
  },
  {
    id: '3',
    name: 'Snake Plant',
    category: PlantType.Indoor,
    price: 30.00,
    description: 'Indestructible plant that thrives in low light and irregular watering. Perfect for beginners.',
    images: [
      'https://loremflickr.com/800/800/snake-plant?lock=3',
      'https://loremflickr.com/800/800/sansevieria?lock=103'
    ],
    stock: 50,
    rating: 4.9,
    care: {
      water: 'Every 2-3 weeks',
      sunlight: LightRequirement.Low,
      temperature: '55-85°F',
      difficulty: Difficulty.Beginner
    },
    features: ['Air-purifying', 'Pet-friendly']
  },
  {
    id: '4',
    name: 'Rare Black Velvet Alocasia',
    category: PlantType.Exotic,
    price: 85.00,
    description: 'Stunning almost black leaves with white veins and velvet texture. A collector\'s dream.',
    images: [
      'https://loremflickr.com/800/800/alocasia,plant?lock=4',
      'https://loremflickr.com/800/800/dark-plant?lock=104'
    ],
    stock: 5,
    rating: 4.7,
    care: {
      water: 'Weekly',
      sunlight: LightRequirement.Medium,
      temperature: '65-80°F',
      difficulty: Difficulty.Expert
    },
    features: ['Exotic']
  },
  {
    id: '5',
    name: 'Terracotta Pot Set',
    category: PlantType.Pots,
    price: 25.00,
    description: 'Set of 3 breathable terracotta pots with drainage holes. Classic design for any plant.',
    images: [
      'https://loremflickr.com/800/800/terracotta,pots?lock=5'
    ],
    stock: 100,
    rating: 4.6,
    care: {
      water: 'N/A',
      sunlight: LightRequirement.None,
      temperature: 'N/A',
      difficulty: Difficulty.None
    },
    features: []
  },
  {
    id: '6',
    name: 'Premium Potting Mix',
    category: PlantType.Tools,
    price: 15.00,
    description: 'Nutrient-rich soil blend perfect for indoor tropical plants to ensure healthy growth.',
    images: [
      'https://loremflickr.com/800/800/soil,gardening?lock=6'
    ],
    stock: 200,
    rating: 4.8,
    care: {
      water: 'N/A',
      sunlight: LightRequirement.None,
      temperature: 'N/A',
      difficulty: Difficulty.None
    },
    features: ['Organic']
  },
    {
    id: '7',
    name: 'Pink Princess Philodendron',
    category: PlantType.Exotic,
    price: 120.00,
    description: 'A rare climbing vine with dark green leaves and bright pink variegation.',
    images: [
      'https://loremflickr.com/800/800/philodendron,pink?lock=7'
    ],
    stock: 3,
    rating: 5.0,
    care: {
      water: 'When top inch dry',
      sunlight: LightRequirement.Bright,
      temperature: '65-80°F',
      difficulty: Difficulty.Intermediate
    },
    features: ['Exotic', 'Rare']
  },
  {
    id: '8',
    name: 'Lavender Plant',
    category: PlantType.Outdoor,
    price: 18.00,
    description: 'Fragrant purple flowers that attract pollinators and provide a calming scent.',
    images: [
      'https://loremflickr.com/800/800/lavender,flowers?lock=8'
    ],
    stock: 30,
    rating: 4.4,
    care: {
      water: 'Sparingly',
      sunlight: LightRequirement.Bright,
      temperature: '60-80°F',
      difficulty: Difficulty.Beginner
    },
    features: ['Scented']
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Plants' },
  { id: PlantType.Indoor, name: 'Indoor' },
  { id: PlantType.Outdoor, name: 'Outdoor' },
  { id: PlantType.Exotic, name: 'Exotic' },
  { id: PlantType.Pots, name: 'Pots & Planters' },
  { id: PlantType.Tools, name: 'Tools & Soil' },
];