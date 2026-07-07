import { MapPin, MessageCircle, Navigation } from 'lucide-react';

const branchLocations = [
  { city: 'محافظة مسقط', area: 'الموالح' },
  { city: 'ولاية لوى', area: '' },
  { city: 'ولاية الخابورة', area: '' },
  { city: 'ولاية شناص', area: '' },
  { city: 'ولاية شناص', area: 'النعمي' },
  { city: 'ولاية شناص', area: 'القلعة' },
  { city: 'ولاية المصنعة', area: '' },
  { city: 'ولاية صحم', area: '' },
  { city: 'ولاية البريمي', area: '' },
  { city: 'ولاية بركاء', area: '' },
  { city: 'ولاية صلالة', area: '' },
  { city: 'ولاية صحار', area: '' },
  { city: 'ولاية السويق', area: '' },
  { city: 'ولاية عبري', area: '' },
];

const Locations = () => {
  return (
    <div className="min-h-screen bg-surface-muted">
      <div className="page-hero mesh-bg border-b border-zinc-100">
        <div className="section-wrap text-center">
          <span className="section-label mb-4">
            <MapPin size={14} />
            14+ فرع
          </span>
          <h1 className="section-title mb-4">مواقعنا</h1>
          <p className="section-desc max-w-lg mx-auto">
            نحن قريبون منك دائماً في كل أنحاء السلطنة
          </p>
        </div>
      </div>

      <div className="section-wrap py-16">
        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { value: '14+', label: 'فرع' },
            { value: '10+', label: 'ولاية' },
            { value: '7', label: 'أيام في الأسبوع' },
            { value: '15', label: 'دقيقة خدمة' },
          ].map(({ value, label }) => (
            <div key={label} className="card p-5 text-center">
              <p className="text-3xl font-black text-brand-600">{value}</p>
              <p className="text-sm text-zinc-500 font-bold mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {branchLocations.map((branch, idx) => (
            <div
              key={idx}
              className="card p-5 flex items-center justify-between flex-row-reverse hover:shadow-soft hover:border-brand-200 transition-all duration-300 group cursor-default"
            >
              <div className="flex items-center gap-4 flex-row-reverse">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-all">
                  <MapPin size={20} />
                </div>
                <div className="text-right">
                  <h3 className="font-black text-zinc-900">{branch.city}</h3>
                  {branch.area && (
                    <p className="text-brand-600 text-sm font-bold">{branch.area}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <Navigation size={16} className="text-zinc-300 group-hover:text-brand-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="dark-section rounded-[2rem] p-10 md:p-14 text-center">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              طعم تجربة في <span className="text-brand-400">كل مكان</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 max-w-md mx-auto">
              شغفنا يصل لكم بجودة وثقة — اطلب الآن عبر الواتساب
            </p>
            <a
              href="https://wa.me/96812345678"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !bg-emerald-500 !shadow-emerald-500/25 hover:!bg-emerald-600 inline-flex"
            >
              <MessageCircle size={20} />
              اطلب الآن عبر الواتساب
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Locations;
