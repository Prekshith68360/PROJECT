
import React from 'react';
import { MOCK_WEATHER } from '../constants';
import { WeatherData } from '../types';
import Card from './ui/Card';

const WeatherIcon: React.FC<{ condition: WeatherData['condition'] }> = ({ condition }) => {
  const icons = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    stormy: '⛈️',
  };
  return <span className="text-4xl">{icons[condition]}</span>;
};

const Weather: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-green-dark mb-6">Weather Intelligence</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {MOCK_WEATHER.map((forecast, index) => (
          <Card key={index} className={`flex flex-col items-center justify-between text-center ${index === 0 ? 'bg-brand-green-light ring-2 ring-brand-green' : ''}`}>
            <h3 className="font-bold text-lg text-brand-green-dark">{forecast.day}</h3>
            <WeatherIcon condition={forecast.condition} />
            <p className="text-2xl font-bold text-brand-brown-dark">{forecast.temp}°C</p>
            <div className="text-sm text-gray-600 mt-2 space-y-1">
              <p>💧 {forecast.rainfall}%</p>
              <p>💨 {forecast.humidity}%</p>
            </div>
          </Card>
        ))}
      </div>
       <Card className="mt-6">
        <h2 className="text-xl font-bold text-brand-green-dark mb-2">Weekly Outlook & Alerts</h2>
        <p className="text-brand-brown-dark">
          High chance of rain tomorrow, consider delaying irrigation. Temperatures will rise towards the end of the week, ensure crops are well-hydrated. The upcoming storm on Friday may require you to protect sensitive crops.
        </p>
      </Card>
    </div>
  );
};

export default Weather;
