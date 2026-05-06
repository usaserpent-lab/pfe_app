import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Home, Info, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <QrCode size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              QRMaker
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-indigo-600 transition-colors flex items-center gap-1 font-medium">
              <Home size={18} /> Home
            </Link>
            <Link to="/generate" className="text-gray-600 hover:text-indigo-600 transition-colors flex items-center gap-1 font-medium">
              <QrCode size={18} /> Generate
            </Link>
            <Link to="/about" className="text-gray-600 hover:text-indigo-600 transition-colors flex items-center gap-1 font-medium">
              <Info size={18} /> About
            </Link>
          </div>

          <div className="flex items-center">
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
