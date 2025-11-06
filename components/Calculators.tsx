import React, { useState } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import { getFertilizerRecommendation } from '../services/geminiService';

type CalculatorType = 'seed' | 'fertilizer' | 'irrigation' | 'profit';

const SeedCalculator: React.FC = () => {
    const [area, setArea] = useState('');
    const [seedRate, setSeedRate] = useState('');
    const [result, setResult] = useState('');

    const calculate = () => {
        const areaNum = parseFloat(area);
        const rateNum = parseFloat(seedRate);
        if (!isNaN(areaNum) && !isNaN(rateNum) && areaNum > 0 && rateNum > 0) {
            setResult(`${(areaNum * rateNum).toFixed(2)} kg`);
        } else {
            setResult('Please enter valid numbers.');
        }
    };

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-green-dark">Seed Calculator</h3>
            <Input label="Field Area (in acres)" type="number" placeholder="e.g., 5" value={area} onChange={e => setArea(e.target.value)} />
            <Input label="Seed Rate (kg per acre)" type="number" placeholder="e.g., 40" value={seedRate} onChange={e => setSeedRate(e.target.value)} />
            <Button onClick={calculate}>Calculate Seeds</Button>
            {result && <p className="mt-4 p-3 bg-brand-green-light rounded-lg font-bold text-brand-green-dark">Total Seed Requirement: {result}</p>}
        </div>
    );
};

const FertilizerCalculator: React.FC = () => {
    const [crop, setCrop] = useState('');
    const [isRecommending, setIsRecommending] = useState(false);
    const [area, setArea] = useState('');
    const [n, setN] = useState('');
    const [p, setP] = useState('');
    const [k, setK] = useState('');
    const [result, setResult] = useState<{n:string, p:string, k:string} | null>(null);

    const handleGetRecommendation = async () => {
        if (!crop.trim()) return;

        setIsRecommending(true);
        setN(''); setP(''); setK('');
        setResult(null);
        
        const recommendation = await getFertilizerRecommendation(crop);
        if (recommendation) {
            setN(recommendation.n.toString());
            setP(recommendation.p.toString());
            setK(recommendation.k.toString());
        } else {
            alert("Could not fetch recommendation. Please try again or enter values manually.");
        }
        setIsRecommending(false);
    };

    const calculate = () => {
        const areaNum = parseFloat(area);
        const nNum = parseFloat(n);
        const pNum = parseFloat(p);
        const kNum = parseFloat(k);

        if (!isNaN(areaNum) && areaNum > 0 && !isNaN(nNum) && !isNaN(pNum) && !isNaN(kNum)) {
            setResult({
                n: (areaNum * nNum).toFixed(2) + ' kg of Nitrogen',
                p: (areaNum * pNum).toFixed(2) + ' kg of Phosphorus',
                k: (areaNum * kNum).toFixed(2) + ' kg of Potassium',
            });
        } else {
            setResult(null);
            if (isNaN(areaNum) || areaNum <= 0) {
                alert("Please enter a valid Field Area.");
            } else {
                alert("Please enter valid N, P, and K values. You can use the 'Get AI Suggestion' feature if you're unsure.");
            }
        }
    }

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-green-dark">Fertilizer Calculator</h3>
            
            <div className="p-4 bg-brand-brown-light/40 rounded-lg space-y-3">
                 <Input label="1. Crop Type" type="text" placeholder="e.g., Wheat, Tomato" value={crop} onChange={e => setCrop(e.target.value)} />
                 <Button onClick={handleGetRecommendation} disabled={!crop.trim() || isRecommending} variant="secondary">
                    {isRecommending ? 'Getting Suggestion...' : '2. Get AI Suggestion for N, P, K'}
                 </Button>
            </div>
            
            <Input label="3. Field Area (in acres)" type="number" placeholder="e.g., 5" value={area} onChange={e => setArea(e.target.value)} />
            <Input label="Nitrogen (N) req. (kg/acre)" type="number" placeholder="AI suggested or manual entry" value={n} onChange={e => setN(e.target.value)} />
            <Input label="Phosphorus (P) req. (kg/acre)" type="number" placeholder="AI suggested or manual entry" value={p} onChange={e => setP(e.target.value)} />
            <Input label="Potassium (K) req. (kg/acre)" type="number" placeholder="AI suggested or manual entry" value={k} onChange={e => setK(e.target.value)} />
            
            <Button onClick={calculate}>4. Calculate Total Fertilizer</Button>

             {result && <div className="mt-4 p-3 bg-brand-green-light rounded-lg font-bold text-brand-green-dark space-y-1">
                <p>Total Nitrogen needed: {result.n}</p>
                <p>Total Phosphorus needed: {result.p}</p>
                <p>Total Potassium needed: {result.k}</p>
            </div>}
        </div>
    );
};

const ProfitEstimator: React.FC = () => {
    const [yieldAmt, setYieldAmt] = useState('');
    const [price, setPrice] = useState('');
    const [cost, setCost] = useState('');
    const [result, setResult] = useState('');

    const calculate = () => {
        const yieldNum = parseFloat(yieldAmt);
        const priceNum = parseFloat(price);
        const costNum = parseFloat(cost);
        if(!isNaN(yieldNum) && !isNaN(priceNum) && !isNaN(costNum)) {
            const revenue = yieldNum * priceNum;
            const profit = revenue - costNum;
            setResult(`₹${profit.toFixed(2)}`);
        }
    };
    
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-green-dark">Profit Estimator</h3>
            <Input label="Expected Yield (in quintals)" type="number" placeholder="e.g., 100" value={yieldAmt} onChange={e => setYieldAmt(e.target.value)} />
            <Input label="Market Price (per quintal)" type="number" placeholder="e.g., 250" value={price} onChange={e => setPrice(e.target.value)} />
            <Input label="Total Cost of Production" type="number" placeholder="e.g., 15000" value={cost} onChange={e => setCost(e.target.value)} />
            <Button onClick={calculate}>Estimate Profit</Button>
            {result && <p className="mt-4 p-3 bg-brand-green-light rounded-lg font-bold text-brand-green-dark">Estimated Profit: {result}</p>}
        </div>
    );
};


const Calculators: React.FC = () => {
  const [activeCalc, setActiveCalc] = useState<CalculatorType>('seed');

  const tabs: { id: CalculatorType; label: string }[] = [
    { id: 'seed', label: 'Seed' },
    { id: 'fertilizer', label: 'Fertilizer' },
    { id: 'profit', label: 'Profit' },
  ];

  const renderCalculator = () => {
    switch (activeCalc) {
      case 'seed':
        return <SeedCalculator />;
      case 'fertilizer':
        return <FertilizerCalculator />;
       case 'profit':
        return <ProfitEstimator />;
      default:
        return <SeedCalculator />;
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-green-dark mb-6">Farming Calculators</h1>
      <div className="flex border-b-2 border-brand-brown-light mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCalc(tab.id)}
            className={`px-4 py-2 text-lg font-semibold transition-colors duration-200 ${
              activeCalc === tab.id
                ? 'border-b-4 border-brand-green text-brand-green-dark'
                : 'text-gray-500 hover:text-brand-green-dark'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <Card>
        {renderCalculator()}
      </Card>
    </div>
  );
};

export default Calculators;
