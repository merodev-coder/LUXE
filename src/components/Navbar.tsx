import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Features', href: '/#features' },
  { name: 'Pricing', href: '/#pricing' },
  { name: 'Docs', href: '/#docs' },
  { name: 'Support', href: '/#support' },
];

const pageLinks = [
  { name: 'Commands', href: '/commands' },
  { name: 'Leaderboard', href: '/leaderboard' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href.startsWith('/#') && isHomePage) {
      const element = document.querySelector(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    return location.pathname === href;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled || isMobileMenuOpen
            ? 'bg-black/80 backdrop-blur-xl border-white/10' 
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-11">
            <Link 
              to="/" 
              className=" gradient-text-emerald text-lg font-semibold tracking-tight hover:opacity-80 transition-opacity"
            >
              LUXE
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-[12px] font-normal tracking-wide text-zinc-400 hover:text-white transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
              
              {pageLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-[12px] font-normal tracking-wide transition-colors duration-300 ${
                    isActive(link.href) 
                      ? 'text-white' 
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <Link
              to="/"
              className="hidden md:flex bg-white text-black text-[12px] font-medium px-3 py-1 rounded-full hover:bg-zinc-200 transition-colors duration-300"
            >
              Add to Discord
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <div 
        className={`fixed inset-0 z-40 bg-black pt-16 transition-all duration-500 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="px-8 py-8 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="block text-2xl font-medium text-zinc-100 hover:text-zinc-400 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          
          {pageLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`block text-2xl font-medium transition-colors ${
                isActive(link.href)
                  ? 'text-white'
                  : 'text-zinc-100 hover:text-zinc-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <Link
            to="/"
            className="gradient-text-emerald inline-block mt-4  text-lg font-medium transition-colors"
          >
            Add to Discord
          </Link>
        </div>
      </div>
    </>
  );
}