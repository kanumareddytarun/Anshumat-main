
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from './icons/Logo';
import ThemeToggle from './ThemeToggle';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Initiatives', path: '/initiatives' },
  { name: 'Programs', path: '/programs' },
  { name: 'Contact', path: '/contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeLinkClass = 'text-primary dark:text-secondary-light';
  const inactiveLinkClass = 'hover:text-primary dark:hover:text-secondary-light transition-colors';

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-sm shadow-md' : 'bg-light-background dark:bg-dark-background'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" aria-label="Anshumat Foundation Home">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} font-medium text-lg`}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <div className="md:hidden ml-4">
              <button onClick={() => setIsOpen(!isOpen)} aria-label="Open menu" aria-expanded={isOpen}>
                {isOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-20 left-0 w-full bg-light-card dark:bg-dark-card shadow-lg transition-transform transform ${isOpen ? 'translate-y-0' : '-translate-y-full'}`} style={{ transitionDuration: '300ms' }}>
        {isOpen && (
            <nav className="flex flex-col items-center space-y-4 p-8">
            {navLinks.map((link) => (
                <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} font-medium text-2xl`}
                >
                {link.name}
                </NavLink>
            ))}
            <div className="mt-4">
                <ThemeToggle />
            </div>
            </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
