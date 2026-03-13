import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Edit, PieChart, User, AlertCircle } from 'lucide-react';
import DemoGenerator from './DemoGenerator';
import EmergencySOS from './EmergencySOS';

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Insights', icon: <Activity size={20} /> },
    { path: '/graphs', label: 'Patterns', icon: <PieChart size={20} /> },
    { path: '/input', label: 'Log Day', icon: <Edit size={20} /> },
    { path: '/profile', label: 'Profile', icon: <User size={20} /> }
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Activity size={24} />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              LifePattern AI
            </h1>
          </div>
          
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  location.pathname === item.path 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
            <DemoGenerator />
            <EmergencySOS />
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-around py-3 border-t border-gray-100">
           {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center p-2 rounded-md ${
                  location.pathname === item.path 
                    ? 'text-blue-600' 
                    : 'text-gray-500'
                }`}
              >
                {item.icon}
                <span className="text-xs mt-1">{item.label}</span>
              </Link>
            ))}
        </div>
      </div>
    </header>
  );
};

export default Navigation;
