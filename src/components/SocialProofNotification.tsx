import React, { useState, useEffect } from 'react';

const fallbackNotifications = [
  { name: 'Rahul', city: 'Delhi', product: 'GFX 7D Car Mats', time: '2 minutes ago' },
  { name: 'Priya', city: 'Mumbai', product: 'Dash Camera', time: '5 minutes ago' },
  { name: 'Amit', city: 'Bangalore', product: 'Body Cover', time: '8 minutes ago' },
  { name: 'Sneha', city: 'Pune', product: 'Steering Cover', time: '12 minutes ago' },
  { name: 'Vikram', city: 'Chennai', product: 'Car Perfume Set', time: '15 minutes ago' },
  { name: 'Neha', city: 'Hyderabad', product: 'Seat Covers', time: '18 minutes ago' },
  { name: 'Karan', city: 'Jaipur', product: 'Phone Mount', time: '22 minutes ago' },
  { name: 'Divya', city: 'Kolkata', product: 'Vacuum Cleaner', time: '25 minutes ago' },
];

const SocialProofNotification: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showNotification = () => {
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };

    const initialTimer = setTimeout(showNotification, 5000);
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % fallbackNotifications.length);
      showNotification();
    }, 15000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const notification = fallbackNotifications[current];

  return (
    <div
      className={`fixed bottom-24 left-4 z-30 max-w-xs transition-all duration-300 hidden lg:block ${
        visible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
      }`}
    >
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-3 flex items-center gap-3">
        <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-green-600 text-lg">✓</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-900 dark:text-white font-medium truncate">
            <strong>{notification.name}</strong> from <strong>{notification.city}</strong>
          </p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">
            ordered {notification.product}
          </p>
          <p className="text-[10px] text-gray-400 dark:text-gray-500">{notification.time}</p>
        </div>
      </div>
    </div>
  );
};

export default SocialProofNotification;
