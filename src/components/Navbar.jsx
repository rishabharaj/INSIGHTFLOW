import React, { useState } from 'react';
import { Activity, Bell, Menu, X } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ['Home', 'Dashboard', 'Data Integration', 'AI Agent', 'Reports'];

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('Home')}>
            <div className="bg-blue-600 p-2 rounded-lg">
              <Activity size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight">INSIGHTFLOW</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === item 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-slate-300 hover:text-white relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 h-2.5 w-2.5 rounded-full"></span>
            </button>
            <button 
              onClick={() => setActiveTab('Profile')}
              className="flex items-center gap-2 hover:bg-slate-800 px-2 py-1 rounded-lg transition-colors"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 flex items-center justify-center font-bold text-xs text-white cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all">
                AS
              </div>
              <span className="text-sm font-medium text-slate-300 hover:text-white">Dr. Alex Sterling</span>
            </button>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => { setActiveTab(item); setIsOpen(false); }}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                   activeTab === item ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
