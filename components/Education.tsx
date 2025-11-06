
import React, { useState } from 'react';
import { MOCK_EDUCATION_RESOURCES } from '../constants';
import Card from './ui/Card';

const AccordionItem: React.FC<{ title: string, content: string, isOpen: boolean, onClick: () => void }> = ({ title, content, isOpen, onClick }) => {
    return (
        <div className="border-b border-brand-brown-light">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-4 px-2"
            >
                <span className="text-lg font-semibold text-brand-green-dark">{title}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <p className="p-4 text-brand-brown-dark bg-brand-green-light/20 rounded-b-lg">
                    {content}
                </p>
            </div>
        </div>
    );
}

const Education: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-green-dark mb-6">Educational Resources</h1>
        <Card>
            {MOCK_EDUCATION_RESOURCES.map((resource, index) => (
                <AccordionItem 
                    key={index}
                    title={resource.title}
                    content={resource.content}
                    isOpen={openIndex === index}
                    onClick={() => handleToggle(index)}
                />
            ))}
        </Card>
    </div>
  );
};

export default Education;
