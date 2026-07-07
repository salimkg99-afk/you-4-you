import { useEffect } from 'react';
import { Phone, MapPin, Mail, Instagram, MessageCircle, Send, Clock } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';

const Contact = () => {
  const { settings, fetchSettings } = useSettingsStore();

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  return (
    <div className="min-h-screen bg-surface-muted">
      <div className="page-hero mesh-bg border-b border-zinc-100">
        <div className="section-wrap text-center">
          <span className="section-label mb-4">نحن هنا لك</span>
          <h1 className="section-title mb-4">تواصل معنا</h1>
          <p className="section-desc max-w-lg mx-auto">
            نحن هنا للإجابة على استفساراتكم وطلباتكم
          </p>
        </div>
      </div>

      <div className="section-wrap py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4 order-2 lg:order-1">
            {[
              {
                icon: Phone,
                title: 'اتصل بنا',
                value: settings.phone,
                href: `tel:${settings.phone.replace(/\s+/g, '')}`,
                color: 'from-brand-400 to-brand-600',
              },
              {
                icon: MapPin,
                title: 'موقعنا',
                value: settings.location,
                color: 'from-amber-400 to-orange-500',
              },
              {
                icon: MessageCircle,
                title: 'واتساب',
                value: 'تحدث معنا مباشرة',
                href: settings.whatsapp.startsWith('http') ? settings.whatsapp : `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`,
                color: 'from-emerald-400 to-green-600',
              },
              {
                icon: Clock,
                title: 'ساعات العمل',
                value: settings.workingHours,
                color: 'from-violet-400 to-purple-600',
              },
            ].map(({ icon: Icon, title, value, href, color }) => {
              const content = (
                <div className="card p-6 flex items-start gap-4 flex-row-reverse hover:shadow-soft transition-all group">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} />
                  </div>
                  <div className="text-right">
                    <h4 className="font-black text-zinc-900 mb-1">{title}</h4>
                    <p className="text-zinc-500 text-sm">{value}</p>
                  </div>
                </div>
              );

              return href ? (
                <a key={title} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block">
                  {content}
                </a>
              ) : (
                <div key={title}>{content}</div>
              );
            })}

            <div className="card p-6 text-right">
              <h4 className="font-black text-zinc-900 mb-4">تابعنا</h4>
              <div className="flex justify-end gap-3">
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-brand-500 hover:text-white transition-all"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  className="w-11 h-11 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-brand-500 hover:text-white transition-all"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <div className="card p-8 md:p-10">
              <h2 className="text-2xl font-black text-zinc-900 mb-2 text-right">أرسل رسالة</h2>
              <p className="text-zinc-500 mb-8 text-right text-sm">سنرد عليك في أقرب وقت ممكن</p>

              <form className="space-y-5 text-right" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2">الاسم بالكامل</label>
                    <input type="text" className="input-field" placeholder="أدخل اسمك" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2">رقم الهاتف</label>
                    <input type="tel" className="input-field" placeholder="968xxxxxxx" dir="ltr" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">الرسالة</label>
                  <textarea
                    rows={5}
                    className="input-field resize-none"
                    placeholder="كيف يمكننا مساعدتك؟"
                  />
                </div>
                <button type="submit" className="btn-primary w-full !rounded-2xl">
                  <Send size={18} />
                  إرسال الرسالة
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
