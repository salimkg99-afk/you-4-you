import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Phone, MapPin, ArrowUpLeft } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';

const Footer = () => {
  const { settings, fetchSettings } = useSettingsStore();

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const quickLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'قائمة الطعام', path: '/menu' },
    { name: 'مواقعنا', path: '/locations' },
    { name: 'من نحن', path: '/about' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  return (
    <footer className="dark-section pt-20 pb-8">
      <div className="section-wrap relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="YOU 4 YOU" className="h-16 w-16 object-contain" />
              <div>
                <h3 className="text-xl font-black">
                  YOU<span className="text-brand-400">4</span>YOU
                </h3>
                <p className="text-xs text-zinc-500 font-bold">وجبات خفيفة عصرية</p>
              </div>
            </div>
            <p className="text-zinc-400 leading-relaxed text-sm">
              نقدّم لكم ألذ الوجبات الخفيفة والآيس كريم بأعلى معايير الجودة. طعم لا يُنسى في كل قمة.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-black text-white mb-6 uppercase tracking-wider">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-zinc-400 hover:text-brand-400 transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <ArrowUpLeft size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black text-white mb-6 uppercase tracking-wider">تواصل معنا</h4>
            <div className="space-y-4">
              <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors text-sm text-right">
                <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center">
                  <Phone size={16} className="text-brand-400" />
                </div>
                {settings.phone}
              </a>
              <div className="flex items-center gap-3 text-zinc-400 text-sm text-right">
                <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center">
                  <MapPin size={16} className="text-brand-400" />
                </div>
                {settings.location}
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black text-white mb-6 uppercase tracking-wider">تابعنا</h4>
            <div className="flex gap-3">
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-brand-500 hover:text-white transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
            </div>
            <p className="text-zinc-500 text-xs mt-6 leading-relaxed">
              تابعنا للحصول على العروض والمنتجات الجديدة أولاً بأول.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} YOU 4 YOU — جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-4">
            <Link to="/admin/login" className="text-zinc-600 hover:text-amber-400 text-xs transition-colors">
              لوحة الإدارة 🔐
            </Link>
            <span className="text-zinc-750 text-xs">|</span>
            <p className="text-zinc-600 text-xs">صُنع بحب في سلطنة عُمان 🇴🇲</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
