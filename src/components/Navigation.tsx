import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Plus, Home } from 'lucide-react';

const Navigation: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">JobTracker</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg transition-colors inline-flex items-center space-x-2 ${
                isActive('/') 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:block">Dashboard</span>
            </Link>
            
            <Link
              to="/add-job"
              className={`px-4 py-2 rounded-lg transition-colors inline-flex items-center space-x-2 ${
                isActive('/add-job')
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:block">Add Job</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;