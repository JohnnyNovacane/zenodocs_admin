import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { useNotifications } from '../Notifications/NotificationProvider';
import NotificationDropdown from '../Notifications/NotificationDropdown';
import DarkModeToggle from '../UI/DarkModeToggle';

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const { getUnreadCount } = useNotifications();
  
  const unreadCount = getUnreadCount();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="flex items-center justify-end px-6 py-4">
        <div className="flex items-center space-x-4">
          <DarkModeToggle 
            variant="dropdown" 
            size="md" 
            showLabel={false}
            className="mr-2"
          />
          
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 transform hover:scale-110"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 dark:bg-red-400 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            
            <NotificationDropdown 
              isOpen={showNotifications}
              onClose={() => setShowNotifications(false)}
            />
          </div>
        </div>
      </div>
    </header>
  );
}