import { Fruit } from '../types';

const COUNTIES = [
  'Meru', 'Makueni', 'Kiambu', 'Murang\'a', 'Kilifi', 'Kisii', 'Nyeri', 'Machakos', 'Taita Taveta'
];

const INITIAL_FRUITS: Fruit[] = [
  {
    id: '1',
    name: 'Hass Avocado',
    category: 'Avocado',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    primaryCounties: ['Murang\'a', 'Kisii', 'Kiambu'],
    description: 'Premium export-quality Hass avocados. Creamy texture with high oil content.',
    currentPrice: 120,
    previousPrice: 115,
    trend: 'up',
    seasonality: 'Main crop: March-August',
    stockLevel: 'High',
    priceHistory: generateHistory(120)
  },
  {
    id: '2',
    name: 'Apple Mango',
    category: 'Mango',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    primaryCounties: ['Makueni', 'Machakos', 'Kilifi'],
    description: 'Sweet, fiber-less mangoes with a rich orange flesh. A local favorite.',
    currentPrice: 85,
    previousPrice: 90,
    trend: 'down',
    seasonality: 'November-March',
    stockLevel: 'Medium',
    priceHistory: generateHistory(85)
  },
  {
    id: '3',
    name: 'Passion Fruit (Purple)',
    category: 'Passion',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    primaryCounties: ['Meru', 'Uasin Gishu', 'Embu'],
    description: 'Aromatic purple passion fruits suitable for juice extraction and fresh consumption.',
    currentPrice: 150,
    previousPrice: 148,
    trend: 'up',
    seasonality: 'All year round (Peaks in Oct-Dec)',
    stockLevel: 'Low',
    priceHistory: generateHistory(150)
  },
  {
    id: '4',
    name: 'Cavendish Banana',
    category: 'Banana',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    primaryCounties: ['Meru', 'Kisii', 'Taita Taveta'],
    description: 'Green-to-yellow ripening bananas. Major staple and dessert fruit.',
    currentPrice: 45,
    previousPrice: 45,
    trend: 'stable',
    seasonality: 'All year round',
    stockLevel: 'High',
    priceHistory: generateHistory(45)
  },
  {
    id: '5',
    name: 'Sweet Yellow Pineapple',
    category: 'Pineapple',
    imageUrl: 'https://picsum.photos/400/300?random=5',
    primaryCounties: ['Kiambu', 'Kericho'],
    description: 'Juicy, sun-ripened pineapples from the highlands of Thika and Gatundu.',
    currentPrice: 90,
    previousPrice: 80,
    trend: 'up',
    seasonality: 'All year round',
    stockLevel: 'Medium',
    priceHistory: generateHistory(90)
  },
  {
    id: '6',
    name: 'Watermelon',
    category: 'Melon',
    imageUrl: 'https://picsum.photos/400/300?random=6',
    primaryCounties: ['Kajiado', 'Machakos', 'Garissa'],
    description: 'Large, sweet red-fleshed watermelons perfect for hydration.',
    currentPrice: 35,
    previousPrice: 38,
    trend: 'down',
    seasonality: 'Jan-April, Aug-Dec',
    stockLevel: 'High',
    priceHistory: generateHistory(35)
  }
];

function generateHistory(basePrice: number) {
  const history = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    // Random fluctuation +/- 10%
    const fluctuation = (Math.random() * 0.2) - 0.1;
    history.push({
      date: d.toLocaleDateString('en-KE', { weekday: 'short' }),
      price: Math.round(basePrice * (1 + fluctuation))
    });
  }
  return history;
}

export const getInitialFruits = (): Fruit[] => INITIAL_FRUITS;

export const simulatePriceUpdate = (fruits: Fruit[]): Fruit[] => {
  return fruits.map(fruit => {
    // 30% chance to update price
    if (Math.random() > 0.7) {
      const change = (Math.random() * 4) - 2; // +/- 2 KES
      const newPrice = Math.max(10, Math.round(fruit.currentPrice + change));
      let trend: 'up' | 'down' | 'stable' = 'stable';
      if (newPrice > fruit.currentPrice) trend = 'up';
      if (newPrice < fruit.currentPrice) trend = 'down';

      // Update history if day changed (omitted for simple demo, just updating current state)
      
      return {
        ...fruit,
        previousPrice: fruit.currentPrice,
        currentPrice: newPrice,
        trend
      };
    }
    return fruit;
  });
};