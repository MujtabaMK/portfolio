import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logoMhk from '../assets/images/logo-mhk.png';

interface NavigationProps {
  isScrolled: boolean;
}

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation({ isScrolled }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  //const [isDarkMode, setIsDarkMode] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [active, setActive] = useState('');

  // Highlight the nav link of the section currently in the middle of the screen
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/[0.97] md:bg-background/90 backdrop-blur-xl border-b border-foreground/10' 
          : 'bg-transparent'
      } ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#"
            aria-label="Mujtaba Khan home"
            className="flex items-center hover:scale-105 transition-transform"
          >
            <img
              src={logoMhk}
              alt="Mujtaba Khan - MHK Logo"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              style={{
                filter:
                  'brightness(0.15) sepia(0.25)',
              }}
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={active === link.href ? 'true' : undefined}
                className={`relative text-sm font-medium hover:text-foreground transition-colors duration-300 group ${
                  active === link.href ? 'text-foreground' : 'text-foreground/70'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full group-hover:left-0 transition-all duration-300 ${
                    active === link.href ? 'w-full left-0' : 'w-0 left-1/2'
                  }`}
                />
              </a>
            ))}
            <a
              href="/books/"
              className="relative text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-300"
            >
              Library
            </a>

            <a
              href="#planner"
              onClick={(e) => handleNavClick(e, '#planner')}
              className="hidden lg:inline-flex px-5 py-2.5 rounded-full bg-[#16130f] text-[#f3eee5] text-sm font-semibold hover:bg-[#2b251e] transition-colors"
            >
              Let's talk
            </a>

            {/* Theme Toggle */}
            {/* <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full bg-foreground/5 hover:bg-foreground/10 transition-colors duration-300 hover:scale-110 active:scale-90"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-foreground" />
              ) : (
                <Moon className="w-5 h-5 text-foreground" />
              )}
            </button> */}
          </div>

          {/* Mobile: CTA + menu button */}
          <div className="md:hidden flex items-center gap-2">
          <a
            href="#planner"
            onClick={(e) => handleNavClick(e, '#planner')}
            className="px-4 py-2 rounded-full bg-[#16130f] text-[#f3eee5] text-xs font-semibold active:scale-95 transition-transform"
          >
            Let's talk
          </a>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
            )}
          </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-background/95 backdrop-blur-xl border-b border-foreground/10 overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              aria-current={active === link.href ? 'true' : undefined}
              className={`block py-3 px-4 rounded-lg text-base font-medium hover:text-foreground hover:bg-foreground/5 transition-colors duration-300 ${
                active === link.href ? 'text-foreground bg-foreground/5 border-l-2 border-primary' : 'text-foreground/70'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="/books/"
            className="block py-3 px-4 rounded-lg text-base font-medium text-foreground/70 hover:text-foreground hover:bg-foreground/5 transition-colors duration-300"
          >
            Library <span className="text-foreground/50 text-sm font-normal">· my novels</span>
          </a>
        </div>
      </div>
    </header>
  );
}
