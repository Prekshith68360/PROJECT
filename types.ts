export enum Page {
  Weather = 'Weather',
  Calculators = 'Calculators',
  Market = 'Market',
  Education = 'Education',
  Community = 'Community',
}

export interface WeatherData {
  day: string;
  temp: number;
  rainfall: number;
  humidity: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy';
}

export interface CropPrice {
  name: string;
  price: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
}

export interface EducationalResource {
  title: string;
  category: string;
  content: string;
}

export interface CommunityPost {
  id: number;
  author: string;
  avatar: string;
  title: string;
  content: string;
  type: 'story' | 'question';
}

export interface Notification {
  id: number;
  type: 'weather' | 'market';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
}