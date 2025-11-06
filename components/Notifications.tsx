import React, { useState, useEffect, useRef } from 'react';
import { Notification } from '../types';

interface NotificationsProps {
  notifications: Notification[];
  onMarkAsRead: (id: number) => void;
  onDismissAll: () => void;
}

const NotificationIcon: React.FC<{ type: 'weather' | 'market' }> = ({ type }) => {
  const baseClasses = "w-8 h-8 rounded-full flex items-center justify-center text-white";
  if (type === 'weather') {
    return <div className={`${baseClasses} bg-blue-500`}>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
    </div>;
  }
  return <div className={`${baseClasses} bg-yellow-500`}>
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
  </div>;
};

const TimeAgo: React.FC<{ timestamp: string }> = ({ timestamp }) => {
    const [timeAgo, setTimeAgo] = useState('');

    useEffect(() => {
        const update = () => {
            const seconds = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / 1000);
            let interval = seconds / 31536000;
            if (interval > 1) { setTimeAgo(Math.floor(interval) + "y ago"); return; }
            interval = seconds / 2592000;
            if (interval > 1) { setTimeAgo(Math.floor(interval) + "mo ago"); return; }
            interval = seconds / 86400;
            if (interval > 1) { setTimeAgo(Math.floor(interval) + "d ago"); return; }
            interval = seconds / 3600;
            if (interval > 1) { setTimeAgo(Math.floor(interval) + "h ago"); return; }
            interval = seconds / 60;
            if (interval > 1) { setTimeAgo(Math.floor(interval) + "m ago"); return; }
            setTimeAgo(Math.floor(seconds) + "s ago");
        };
        update();
        const intervalId = setInterval(update, 60000); // update every minute
        return () => clearInterval(intervalId);
    }, [timestamp]);

    return <span className="text-xs text-gray-500">{timeAgo}</span>
};

const Notifications: React.FC<NotificationsProps> = ({ notifications, onMarkAsRead, onDismissAll }) => {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      onMarkAsRead(notification.id);
    }
  };

  return (
    <div className="relative" ref={panelRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-white rounded-full p-2 text-gray-500 hover:text-brand-green-dark hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
        aria-label="View notifications"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 block h-5 w-5 transform -translate-y-1/2 translate-x-1/2 rounded-full ring-2 ring-white bg-red-500 text-white text-xs flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-80 max-w-sm rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-40">
          <div className="p-3 border-b flex justify-between items-center">
            <h3 className="font-bold text-lg text-brand-brown-dark">Notifications</h3>
            {notifications.length > 0 && 
              <button onClick={onDismissAll} className="text-sm text-brand-green hover:underline">Dismiss All</button>
            }
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div 
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`flex items-start p-3 space-x-3 cursor-pointer hover:bg-gray-50 ${!notification.read ? 'bg-brand-green-light/20' : ''}`}
                >
                  <NotificationIcon type={notification.type} />
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-brand-brown-dark">{notification.title}</p>
                    <p className="text-sm text-gray-700">{notification.message}</p>
                    <TimeAgo timestamp={notification.timestamp} />
                  </div>
                  {!notification.read && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full self-center"></div>}
                </div>
              ))
            ) : (
              <p className="p-6 text-center text-gray-500">No new notifications.</p>
            )}
          </div>
          <div className="p-3 bg-gray-50 rounded-b-lg">
             <p className="text-xs text-center text-gray-500">
                Want SMS alerts? Check your account settings.
             </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
