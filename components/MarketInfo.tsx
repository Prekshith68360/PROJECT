
import React from 'react';
import { MOCK_CROP_PRICES } from '../constants';
import { CropPrice } from '../types';
import Card from './ui/Card';

const TrendIcon: React.FC<{ trend: CropPrice['trend'] }> = ({ trend }) => {
  if (trend === 'up') {
    return <span className="text-green-500">▲</span>;
  }
  if (trend === 'down') {
    return <span className="text-red-500">▼</span>;
  }
  return <span className="text-gray-500">▬</span>;
};

const MarketInfo: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-green-dark mb-6">Market Information</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b-2 border-brand-brown-light">
              <tr>
                <th className="p-4 text-lg font-semibold text-brand-green-dark">Crop</th>
                <th className="p-4 text-lg font-semibold text-brand-green-dark">Price</th>
                <th className="p-4 text-lg font-semibold text-brand-green-dark">Trend</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_CROP_PRICES.map((crop) => (
                <tr key={crop.name} className="border-b border-brand-brown-light last:border-b-0">
                  <td className="p-4 font-medium text-brand-brown-dark">{crop.name}</td>
                  <td className="p-4 text-brand-brown-dark">
                    ₹{crop.price} <span className="text-sm text-gray-500">/{crop.unit}</span>
                  </td>
                  <td className="p-4">
                    <TrendIcon trend={crop.trend} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
        <Card className="mt-6">
            <h2 className="text-xl font-bold text-brand-green-dark mb-2">Market Analysis</h2>
            <p className="text-brand-brown-dark">
                Soybean and Wheat prices are currently trending upwards due to increased demand. It might be a good time to sell if you have stock. Corn prices are slightly down due to high supply; consider holding if possible.
            </p>
        </Card>
    </div>
  );
};

export default MarketInfo;
