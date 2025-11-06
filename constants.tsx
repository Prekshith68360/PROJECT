import React from 'react';
import { Page, WeatherData, CropPrice, EducationalResource, CommunityPost, Notification } from './types';

export const NAV_ITEMS = [
  {
    page: Page.Weather,
    label: 'Weather',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    page: Page.Calculators,
    label: 'Calculators',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    page: Page.Market,
    label: 'Market',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    page: Page.Education,
    label: 'Learn',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    page: Page.Community,
    label: 'Community',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

export const MOCK_WEATHER: WeatherData[] = [
  { day: 'Today', temp: 28, rainfall: 10, humidity: 65, condition: 'sunny' },
  { day: 'Tomorrow', temp: 26, rainfall: 60, humidity: 75, condition: 'rainy' },
  { day: 'Wed', temp: 27, rainfall: 20, humidity: 70, condition: 'cloudy' },
  { day: 'Thu', temp: 29, rainfall: 5, humidity: 60, condition: 'sunny' },
  { day: 'Fri', temp: 25, rainfall: 80, humidity: 85, condition: 'stormy' },
  { day: 'Sat', temp: 28, rainfall: 15, humidity: 68, condition: 'cloudy' },
  { day: 'Sun', temp: 30, rainfall: 0, humidity: 55, condition: 'sunny' },
];

export const MOCK_CROP_PRICES: CropPrice[] = [
  { name: 'Wheat', price: 250, unit: 'per quintal', trend: 'up' },
  { name: 'Rice', price: 180, unit: 'per quintal', trend: 'stable' },
  { name: 'Corn', price: 150, unit: 'per quintal', trend: 'down' },
  { name: 'Soybean', price: 450, unit: 'per quintal', trend: 'up' },
  { name: 'Cotton', price: 600, unit: 'per quintal', trend: 'stable' },
  { name: 'Sugarcane', price: 35, unit: 'per quintal', trend: 'down' },
];

export const MOCK_EDUCATION_RESOURCES: EducationalResource[] = [
    { title: 'Soil Preparation Techniques', category: 'Farming Basics', content: 'Healthy soil is the foundation of a successful farm. Start by testing your soil to understand its pH and nutrient levels. Amend the soil with organic matter like compost to improve structure and fertility. Tilling should be done carefully to avoid soil erosion.' },
    { title: 'Effective Pest Control Methods', category: 'Crop Protection', content: 'Integrated Pest Management (IPM) is a sustainable approach. Use companion planting to deter pests naturally. Introduce beneficial insects like ladybugs. Use organic pesticides like neem oil as a last resort to protect pollinators.' },
    { title: 'Water Conservation Practices', category: 'Sustainability', content: 'Water is a precious resource. Use drip irrigation to deliver water directly to the plant roots, minimizing evaporation. Mulch your crops to retain soil moisture. Collect rainwater in barrels for a sustainable water source.' },
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
    { id: 1, author: 'Rajesh Kumar', avatar: 'https://picsum.photos/id/1005/100/100', title: 'My Bumper Tomato Harvest!', type: 'story', content: 'Just wanted to share my success this season! Using the drip irrigation tips I found here, I got the best tomato yield in years. So thankful for this community!' },
    { id: 2, author: 'Sunita Devi', avatar: 'https://picsum.photos/id/1011/100/100', title: 'What is this pest on my brinjal plants?', type: 'question', content: 'I have found these small white flies on the underside of my brinjal leaves. Does anyone know what they are and how to get rid of them organically?' },
    { id: 3, author: 'Amit Singh', avatar: 'https://picsum.photos/id/1025/100/100', title: 'Advice for first-time corn farmers?', type: 'question', content: 'I am planting corn for the first time on my 2-acre plot. Any advice on seed spacing and fertilizer would be greatly appreciated!' },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
    {
        id: 1,
        type: 'weather',
        title: 'Heavy Rain Warning',
        message: 'A storm is expected on Friday with 80% rainfall. Protect sensitive crops.',
        read: false,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
    },
    {
        id: 2,
        type: 'market',
        title: 'Price Drop Alert',
        message: 'Corn prices have dropped by 5%. Consider holding your stock.',
        read: false,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    },
    {
        id: 3,
        type: 'weather',
        title: 'High Temperatures',
        message: 'Heatwave expected on Sunday. Ensure crops are well-hydrated.',
        read: true,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    },
];