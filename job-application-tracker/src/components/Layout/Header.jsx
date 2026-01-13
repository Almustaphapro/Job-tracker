import React from 'react';
import { Bell, User } from 'lucide-react';
import MobileSidebar from './MobileSidebar';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 md:px-6 md:py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          {/* Mobile Sidebar Toggle */}
          <MobileSidebar />
          
          {/* Date Display */}
          <div className="text-sm text-gray-600">
            <span className="hidden md:inline">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
            <span className="md:hidden">
              {new Date().toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
        </div>
        
        {/* Right side icons */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full relative transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <User size={18} className="text-blue-600" />
            </div>
            <span className="font-medium hidden md:block">User</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;