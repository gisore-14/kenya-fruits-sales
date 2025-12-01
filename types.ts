export interface PricePoint {
  date: string;
  price: number;
}

export interface Fruit {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  primaryCounties: string[];
  description: string;
  currentPrice: number; // KES per kg
  previousPrice: number;
  trend: 'up' | 'down' | 'stable';
  seasonality: string;
  stockLevel: 'High' | 'Medium' | 'Low';
  priceHistory: PricePoint[];
}

export interface MarketAlert {
  id: string;
  message: string;
  severity: 'info' | 'warning' | 'success';
  timestamp: Date;
}

export interface ChatMessagePart {
  text: string;
}

export interface ChatHistoryItem {
  role: string;
  parts: ChatMessagePart[];
}

export enum ViewState {
  MARKETPLACE = 'MARKETPLACE',
  DETAILS = 'DETAILS',
  SERVICES = 'SERVICES',
  BLOG = 'BLOG',
  LEGAL = 'LEGAL'
}