import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'قائمة الطعام', path: '/menu' },
    { name: 'مواقعنا', path: '/locations' },
    { name: 'من نحن', path: '/about' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-soft border-b border-zinc-100'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-wrap">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="YOU 4 YOU"
              className="h-14 w-14 object-contain drop-shadow-md group-hover:scale-105 transition-transform"
            />
            <div className="hidden sm:block">
              <span className="block text-xl font-black tracking-tight leading-none">
                <span className="text-zinc-900">YOU</span>
                <span className="text-brand-500">4</span>
                <span className="text-zinc-900">YOU</span>
              </span>
              <span className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase">
                وجبات خفيفة
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                    : 'text-zinc-600 hover:text-brand-600 hover:bg-brand-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/menu" className="btn-primary !py-3 !px-6 !text-sm !rounded-xl">
              <ShoppingBag size={18} />
              اطلب الآن
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2.5 rounded-xl text-zinc-700 hover:bg-zinc-100 transition-colors"
            aria-label="القائمة"
          >
            {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-zinc-100 shadow-xl animate-fade-up">
          <div className="section-wrap py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3.5 rounded-xl font-bold transition-all ${
                  isActive(link.path)
                    ? 'bg-brand-500 text-white'
                    : 'text-zinc-600 hover:bg-brand-50 hover:text-brand-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/menu" className="btn-primary w-full mt-3 !rounded-xl">
              <ShoppingBag size={18} />
              اطلب الآن
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
