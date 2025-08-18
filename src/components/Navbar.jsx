import React from 'react';
import { Menu, X } from 'lucide-react';

// Props:
// - navItems: string[]
// - scrolled: boolean
// - isMenuOpen: boolean
// - onToggleMenu: () => void
// - onOpenSchedule: () => void
const Navbar = React.memo(function Navbar({ navItems, scrolled, isMenuOpen, onToggleMenu, onOpenSchedule }) {
  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-slate-900/50 border-b border-slate-800'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-white">Kenbright AI</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium"
              >
                {item}
              </a>
            ))}
            <button
              onClick={onOpenSchedule}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105"
            >
              Schedule Demo
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={onToggleMenu} className="text-gray-300 hover:text-white transition-colors duration-200">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96' : 'max-h-0'} overflow-hidden bg-slate-900/95 backdrop-blur-md`}
      >
        <div className="px-4 py-2 space-y-2 border-t border-slate-800">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="block py-2 font-medium text-gray-300 hover:text-blue-400 transition-colors"
              onClick={onToggleMenu}
            >
              {item}
            </a>
          ))}
          {/* Intentionally leaving mobile 'Schedule Demo' behavior unchanged from original (no onClick) */}
          <button className="w-full px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            Schedule Demo
          </button>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
