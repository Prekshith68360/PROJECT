
import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { getFarmingAdvice } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';


const AskExpert: React.FC = () => {
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setResponse('');
        const advice = await getFarmingAdvice(query);
        setResponse(advice);
        setIsLoading(false);
    };

    return (
        <Card>
            <h2 className="text-2xl font-bold text-brand-green-dark mb-4">Ask an AI Expert</h2>
            <p className="text-brand-brown-dark mb-4">Have a question about your crops, soil, or pests? Get instant advice from our AI-powered agricultural expert.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
                <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g., How can I improve the nitrogen in my soil naturally?"
                    className="w-full h-24 p-3 border border-brand-brown-light rounded-lg bg-gray-50 focus:ring-brand-green focus:border-brand-green"
                    disabled={isLoading}
                />
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Getting Advice...' : 'Ask Question'}
                </Button>
            </form>

            {isLoading && (
                <div className="mt-6 flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-brand-green animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-4 h-4 rounded-full bg-brand-green animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-4 h-4 rounded-full bg-brand-green animate-bounce"></div>
                </div>
            )}

            {response && (
                <div className="mt-6 p-4 bg-brand-green-light/30 rounded-lg">
                    <h3 className="font-bold text-lg text-brand-green-dark mb-2">Expert's Advice:</h3>
                    <div className="prose prose-sm max-w-none text-brand-brown-dark">
                         <ReactMarkdown>{response}</ReactMarkdown>
                    </div>
                </div>
            )}
        </Card>
    );
};

export default AskExpert;
