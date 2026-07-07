import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import ProductCard from '../components/ProductCard';
import {
  ArrowLeft,
  Zap,
  Heart,
  ShieldCheck,
  MapPin,
  Clock,
  Users,
  ChevronLeft,
} from 'lucide-react';

const stats = [
  { icon: MapPin, value: '+14', label: 'فرع في السلطنة' },
  { icon: Users, value: '+10K', label: 'عميل سعيد' },
  { icon: Clock, value: '15', label: 'دقيقة خدمة' },
];

const marqueeItems = [
  'فشار طازج', 'آيس كريم', 'وجبات خفيفة', 'نكهات فريدة', 'جودة مضمونة',
  'YOU 4 YOU', 'طعم لا يُقاوم', 'صُنع بحب',
];

const Home = () => {
  const { products, fetchProducts, isLoading } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const featuredProducts = products.filter((p) => !p.isHidden).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center mesh-bg overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-amber-200/40 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

        <div className="section-wrap relative z-10 w-full pt-28 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-right order-2 lg:order-1 animate-fade-up">
              <span className="section-label mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                وجبات خفيفة عصرية
              </span>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-zinc-900 mb-6 leading-[1.1]">
                طعم السعادة
                <br />
                <span className="gradient-text">في كل لقمة</span>
              </h1>

              <p className="text-xl text-zinc-500 mb-10 leading-relaxed max-w-lg">
                استمتع بألذ الوجبات الخفيفة والآيس كريم المنعش. جودة عالية، نكهات فريدة، وتجربة لا تُنسى.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-14">
                <Link to="/menu" className="btn-primary group">
                  اكتشف القائمة
                  <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                </Link>
                <Link to="/locations" className="btn-secondary">
                  <MapPin size={18} />
                  أقرب فرع
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="text-center p-4 rounded-2xl bg-white/70 backdrop-blur border border-zinc-100">
                    <Icon size={20} className="text-brand-500 mx-auto mb-2" />
                    <div className="text-2xl font-black text-zinc-900">{value}</div>
                    <div className="text-xs text-zinc-500 font-bold mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative order-1 lg:order-2 animate-fade-up" style={{ animationDelay: '0.15s' }}>
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-500/10 border border-white bg-white/50">
                <img
                  src="/images/hero-snacks.jpg"
                  alt="YOU 4 YOU Snacks"
                  className="w-full h-auto object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
              </div>

              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-4 border border-zinc-100 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-400 flex items-center justify-center text-zinc-950 text-xl">
                    🔥
                  </div>
                  <div>
                    <p className="font-black text-zinc-900 text-sm">الأكثر طلباً</p>
                    <p className="text-xs text-zinc-500">+500 طلب يومياً</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 bg-amber-400 text-zinc-950 rounded-2xl px-5 py-3 shadow-glow font-black text-sm rotate-[-3deg]">
                طعم لا يُقاوم!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-zinc-950 py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="mx-8 text-white/80 font-bold text-sm flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="section-wrap">
          <div className="text-center mb-16">
            <span className="section-label mb-4">لماذا نحن؟</span>
            <h2 className="section-title mb-4">تجربة مختلفة</h2>
            <p className="section-desc max-w-xl mx-auto">نحرص على تقديم أفضل تجربة في كل زيارة</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'خدمة سريعة',
                desc: 'نحن ندرك قيمة وقتك، لذا نحضر طلبك بسرعة فائقة.',
                accent: 'from-amber-400 to-orange-500',
              },
              {
                icon: Heart,
                title: 'صُنع بحب',
                desc: 'كل وجبة نحضرها لك تعكس اهتمامنا بأدق التفاصيل.',
                accent: 'from-rose-400 to-pink-500',
              },
              {
                icon: ShieldCheck,
                title: 'جودة مضمونة',
                desc: 'نستخدم أفضل المكونات الطازجة لضمان مذاق رائع.',
                accent: 'from-emerald-400 to-teal-500',
              },
            ].map(({ icon: Icon, title, desc, accent }) => (
              <div
                key={title}
                className="group p-8 rounded-3xl border border-zinc-100 hover:border-brand-200 hover:shadow-soft transition-all duration-500 text-right"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${accent} text-white mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-black text-zinc-900 mb-3">{title}</h3>
                <p className="text-zinc-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-surface-muted">
        <div className="section-wrap">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
            <div className="text-right">
              <span className="section-label mb-4">قائمتنا</span>
              <h2 className="section-title mb-3">الأكثر مبيعاً</h2>
              <p className="section-desc">جرب مفضلات عملائنا الآن</p>
            </div>
            <Link
              to="/menu"
              className="btn-outline !rounded-2xl group shrink-0"
            >
              عرض كل القائمة
              <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading
              ? [1, 2, 3, 4].map((n) => (
                  <div key={n} className="aspect-[3/4] bg-zinc-200 animate-pulse rounded-3xl" />
                ))
              : featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 dark-section">
        <div className="section-wrap relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/20 text-brand-300 text-sm font-bold mb-6 border border-brand-500/30">
            14+ فرع في السلطنة
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            جاهز لتجربة <span className="text-brand-400">لا تُنسى</span>؟
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            اكتشف أقرب فرع لك أو تصفّح قائمتنا الكاملة واطلب الآن
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-primary">
              تصفّح القائمة
            </Link>
            <Link to="/contact" className="btn-secondary !bg-zinc-800 !text-white !border-zinc-700 hover:!bg-zinc-700">
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
