import React from 'react';

interface TreeButtonProps {
  onClick: () => void;
}

const TreeButton: React.FC<TreeButtonProps> = ({ onClick }) => {
  return (
    <>
      <button
        onClick={onClick}
        className="fixed bottom-6 right-6 z-40 w-20 h-20 bg-brand-green-dark rounded-full shadow-2xl flex items-center justify-center text-white transform transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green-light group"
        aria-label="Open Text to Speech Chatbot"
        title="Speak Text"
      >
        <div className="relative w-12 h-12">
            {/* Tree Trunk */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-6 bg-brand-brown-dark rounded-t-sm transition-all duration-300 group-hover:h-7"></div>
            {/* Tree Leaves */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-brand-green rounded-full transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 animate-breathe">
                 {/* Inner shine */}
                 <div className="absolute top-1 left-2 w-4 h-4 bg-brand-green-light/50 rounded-full blur-sm"></div>
            </div>
        </div>
      </button>
      <style>{`
        @keyframes breathe {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-breathe {
          animation: breathe 4s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default TreeButton;
