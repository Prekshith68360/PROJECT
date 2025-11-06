import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Page, Notification } from './types';
import { INITIAL_NOTIFICATIONS } from './constants';
import Navigation from './components/Navigation';
import Weather from './components/Weather';
import Calculators from './components/Calculators';
import MarketInfo from './components/MarketInfo';
import Education from './components/Education';
import Community from './components/Community';
import SecretChatbot from './components/SecretChatbot';
import Notifications from './components/Notifications';
import TreeButton from './components/ui/TreeButton';
import MainChatbot from './components/MainChatbot';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Weather);
  const [isSecretChatbotOpen, setIsSecretChatbotOpen] = useState(false);
  const [isMainChatbotOpen, setIsMainChatbotOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  // Easter egg logic for chatbot
  const logoClickCount = useRef(0);
  const logoClickTimer = useRef<number | null>(null);

  // Simulate receiving a new notification after app load
  useEffect(() => {
    const timer = setTimeout(() => {
      const newNotification: Notification = {
        id: Date.now(),
        type: 'market',
        title: 'Price Surge Alert',
        message: 'Soybean prices have increased by 12%. Consider selling your stock.',
        read: false,
        timestamp: new Date().toISOString(),
      };
      setNotifications(prev => [newNotification, ...prev]);
    }, 7000); // 7 seconds after component mounts

    return () => clearTimeout(timer);
  }, []);


  const handleMarkNotificationAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleDismissAllNotifications = () => {
    setNotifications([]);
  };

  const handleLogoClick = () => {
    logoClickCount.current += 1;

    if (logoClickTimer.current) {
      clearTimeout(logoClickTimer.current);
    }

    if (logoClickCount.current >= 5) {
      setIsSecretChatbotOpen(true);
      logoClickCount.current = 0;
    } else {
      logoClickTimer.current = window.setTimeout(() => {
        logoClickCount.current = 0;
      }, 1500); // Reset after 1.5 seconds
    }
  };


  const renderContent = useMemo(() => {
    switch (activePage) {
      case Page.Weather:
        return <Weather />;
      case Page.Calculators:
        return <Calculators />;
      case Page.Market:
        return <MarketInfo />;
      case Page.Education:
        return <Education />;
      case Page.Community:
        return <Community />;
      default:
        return <Weather />;
    }
  }, [activePage]);

  return (
    <div className="bg-brand-brown-light min-h-screen font-sans text-brand-brown-dark">
      <div className="flex flex-col md:flex-row">
        <Navigation activePage={activePage} setActivePage={setActivePage} onLogoClick={handleLogoClick} />
        <main className="flex-1 p-4 pb-24 md:pb-4 md:ml-20 lg:ml-64 transition-all duration-300 relative">
          <div className="absolute top-4 right-4 z-30">
            <Notifications 
              notifications={notifications}
              onMarkAsRead={handleMarkNotificationAsRead}
              onDismissAll={handleDismissAllNotifications}
            />
          </div>
          {renderContent}
        </main>
      </div>
      <SecretChatbot isOpen={isSecretChatbotOpen} onClose={() => setIsSecretChatbotOpen(false)} />
      
      <TreeButton onClick={() => setIsMainChatbotOpen(true)} />
      <MainChatbot isOpen={isMainChatbotOpen} onClose={() => setIsMainChatbotOpen(false)} />
    </div>
  );
};

export default App;