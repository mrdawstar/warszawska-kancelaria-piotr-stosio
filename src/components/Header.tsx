import { useState, useEffect } from 'react';
import { Menu, X, Search, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { label: 'Strona główna', href: '#home' },
  { label: 'O mnie', href: '#about' },
  { label: 'Specjalizacje', href: '#specializations' },
  { label: 'Blog', href: '#blog' },
  { label: 'Zaufali Mi', href: '#trusted' },
  { label: 'Kontakt', href: '#contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-navy/95 backdrop-blur-md shadow-premium py-2 sm:py-3'
          : 'bg-navy/80 backdrop-blur-sm py-3 sm:py-4 lg:py-6'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Mobile contact bar */}
        <div className="flex lg:hidden items-center justify-center gap-4 text-xs mb-2 pb-2 border-b border-gold/20">
          <a
            href="tel:+48604183261"
            className="flex items-center gap-1.5 text-primary-foreground/80"
          >
            <Phone className="w-3 h-3 text-gold" />
            <span>604 183 261</span>
          </a>
          <span className="text-gold/40">|</span>
          <a
            href="mailto:biuro@warszawskakancelaria.com"
            className="flex items-center gap-1.5 text-primary-foreground/80"
          >
            <Mail className="w-3 h-3 text-gold" />
            <span className="truncate max-w-[140px]">biuro@warszawskakancelaria.com</span>
          </a>
        </div>

        {/* Desktop contact bar */}
        <div className="hidden lg:flex items-center justify-end gap-6 text-sm mb-3 pb-3 border-b border-gold/20">
          <a
            href="mailto:biuro@warszawskakancelaria.com"
            className="flex items-center gap-2 text-primary-foreground/80 hover:text-gold transition-colors duration-300"
          >
            <Mail className="w-4 h-4 text-gold" />
            biuro@warszawskakancelaria.com
          </a>
          <a
            href="tel:+48604183261"
            className="flex items-center gap-2 text-primary-foreground/80 hover:text-gold transition-colors duration-300"
          >
            <Phone className="w-4 h-4 text-gold" />
            604 183 261
          </a>
        </div>

        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex-shrink-0 min-w-0">
            <div className="text-primary-foreground">
              <h1 className="font-serif text-sm sm:text-base lg:text-xl font-semibold tracking-wide leading-tight">
                Kancelaria Radcy Prawnego
              </h1>
              <p className="text-gold text-xs sm:text-sm lg:text-base font-medium tracking-widest">
                PIOTR STOSIO
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-2 text-sm text-primary-foreground/80 hover:text-gold transition-colors duration-300 relative group whitespace-nowrap"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-primary-foreground/80 hover:text-gold transition-colors duration-300"
              aria-label="Szukaj"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 text-primary-foreground/80 hover:text-gold transition-colors duration-300"
              aria-label={isMobileMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-navy/95 backdrop-blur-md p-4 sm:p-6"
          >
            <div className="container mx-auto">
              <input
                type="text"
                placeholder="Szukaj..."
                className="w-full bg-navy-light border border-gold/30 text-primary-foreground px-4 sm:px-6 py-3 sm:py-4 rounded-lg focus:outline-none focus:border-gold transition-colors text-sm sm:text-base"
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-navy/98 backdrop-blur-md border-t border-gold/20 fixed left-0 right-0 top-auto max-h-[calc(100vh-100px)] overflow-y-auto"
          >
            <nav className="container mx-auto px-4 py-4 sm:py-6">
              <div className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-4 py-3 text-primary-foreground/90 hover:text-gold hover:bg-navy-light rounded-lg transition-all duration-300 text-base font-medium"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gold/20 space-y-3">
                <a
                  href="tel:+48604183261"
                  className="flex items-center gap-3 text-gold font-medium px-4 py-2"
                >
                  <Phone className="w-5 h-5" />
                  Zadzwoń: 604 183 261
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
