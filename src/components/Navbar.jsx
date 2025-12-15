import React, { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md border-b border-green-900/30 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex-shrink-0">
             <a href="#" className="text-2xl font-bold text-white">
              Wanjiru<span className="text-green-500">.Dev</span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-green-400 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <a
              href='/MAINA_WANJIRU_CV.pdf'
              download='MAINA_WANJIRU_CV.pdf'
              target="_blank"
              rel="noopener noreferrer"
            
              className="flex items-center gap-2 bg-green-600 text-black font-bold px-4 py-2 rounded-md hover:bg-green-500 transition-colors"
            >
              <Download size={18} />
              <span>Resume</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-green-500 hover:text-green-400 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black border-t border-green-900 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)} 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-green-400 hover:bg-gray-900 w-full text-center"
              >
                {link.name}
              </a>
            ))}
      
            <a
              href="/MAINA_WANJIRU_CV.pdf"
              className="mt-4 flex items-center justify-center gap-2 bg-green-600 text-black font-bold px-4 py-2 rounded-md w-3/4 hover:bg-green-500"
            >
              <Download size={18} />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;