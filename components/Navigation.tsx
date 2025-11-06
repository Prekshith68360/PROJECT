import React from 'react';
import { Page } from '../types';
import { NAV_ITEMS } from '../constants';

interface NavigationProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  onLogoClick: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ activePage, setActivePage, onLogoClick }) => {
  return (
    <>
      {/* Bottom Nav for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-brand-green-dark h-16 flex justify-around items-center z-50 md:hidden">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.page}
            onClick={() => setActivePage(item.page)}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
              activePage === item.page ? 'text-white' : 'text-brand-green-light'
            }`}
            aria-label={item.label}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Sidebar for Desktop */}
      <nav className="hidden md:flex flex-col w-20 lg:w-64 bg-brand-green-dark text-white min-h-screen fixed top-0 left-0 z-40 transition-all duration-300">
        <div 
          className="flex items-center justify-center lg:justify-start h-20 px-6 border-b border-brand-green cursor-pointer"
          onClick={onLogoClick}
          title="Click me..."
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-green-light" viewBox="0 0 20 20" fill="currentColor">
              <path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V9.236a1 1 0 00-1.447-.894l-4 2a1 1 0 00-.553.894V17zM15.212 6.212A3 3 0 0012 4s-1.121 0-2 .5c-1.121.625-2 2.125-2 3.5s.879 2.875 2 3.5c.879.5 2 .5 2 .5a3 3 0 002.788-2.212z" />
              <path d="M9 17a1 1 0 01-1.447.894l-4-2A1 1 0 013 15V9.236a1 1 0 011.447-.894l4 2a1 1 0 01.553.894V17zM7.212 6.212A3 3 0 0110 4s1.121 0 2 .5c1.121.625 2 2.125 2 3.5s-.879 2.875-2 3.5c-.879.5-2 .5-2 .5a3 3 0 01-2.788-2.212z" />
            </svg>
          <span className="hidden lg:inline text-xl font-bold ml-3">Farmer's Pal</span>
        </div>
        <ul className="flex flex-col py-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.page}>
              <button
                onClick={() => setActivePage(item.page)}
                className={`flex items-center w-full py-4 px-6 transition-colors duration-200 ${
                  activePage === item.page
                    ? 'bg-brand-green text-white'
                    : 'text-brand-green-light hover:bg-brand-green hover:text-white'
                }`}
              >
                {item.icon}
                <span className="hidden lg:inline ml-4 font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navigation;