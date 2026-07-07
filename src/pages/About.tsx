import { Target, Eye, Award, Users } from 'lucide-react';

const milestones = [
  { year: '2020', title: 'البداية', desc: 'انطلقنا بشغف لتقديم تجربة مختلفة في عالم الوجبات الخفيفة.' },
  { year: '2022', title: 'التوسع', desc: 'افتتحنا فروعاً جديدة في عدة ولايات عُمانية.' },
  { year: '2024', title: 'التميز', desc: 'أصبحنا وجهة مفضلة لآلاف العملاء في السلطنة.' },
  { year: '2026', title: 'المستقبل', desc: 'نستمر في الابتكار وإضافة نكهات جديدة ومميزة.' },
];

const About = () => {
  return (
    <div className="min-h-screen bg-surface-muted">
      <div className="page-hero mesh-bg border-b border-zinc-100">
        <div className="section-wrap text-center">
          <span className="section-label mb-4">قصتنا</span>
          <h1 className="section-title mb-4">من نحن</h1>
          <p className="section-desc max-w-2xl mx-auto">
            رحلة بدأت بشغف ووصلت لقلوب آلاف العملاء
          </p>
        </div>
      </div>

      <div className="section-wrap py-20">
        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
            <img
              src="/images/twister-about.jpg"
              alt="YOU 4 YOU"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur rounded-2xl px-6 py-4">
              <p className="font-black text-2xl text-brand-600">+4</p>
              <p className="text-sm text-zinc-600 font-bold">سنوات من الشغف</p>
            </div>
          </div>

          <div className="text-right">
            <h2 className="text-3xl font-black text-zinc-900 mb-6">
              شغفنا <span className="gradient-text">يصل إليك</span>
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-6 text-lg">
              بدأ مشروع <strong className="text-brand-600">YOU 4 YOU</strong> بشغف لتقديم تجربة مختلفة ومميزة في عالم الوجبات الخفيفة. نحن نؤمن بأن السعادة تكمن في التفاصيل الصغيرة، ولذلك نحرص على تقديم منتجاتنا بأفضل جودة وأجمل حلة.
            </p>
            <p className="text-zinc-600 leading-relaxed text-lg">
              نحن فخورون بما وصلنا إليه، ونتطلع دائماً للتطوير وإضافة كل ما هو جديد ومميز لقائمتنا لخدمتكم بشكل أفضل.
            </p>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          <div className="card p-8 text-right group hover:shadow-soft transition-all">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-black text-zinc-900 mb-4">رؤيتنا</h3>
            <p className="text-zinc-500 leading-relaxed">
              أن نكون الوجهة الأولى لكل من يبحث عن التميز والمذاق الرائع في الوجبات الخفيفة في سلطنة عمان.
            </p>
          </div>

          <div className="card p-8 text-right group hover:shadow-soft transition-all">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-black text-zinc-900 mb-4">رسالتنا</h3>
            <p className="text-zinc-500 leading-relaxed">
              تقديم وجبات خفيفة مبتكرة بجودة عالية وخدمة سريعة ترسم الابتسامة على وجوه عملائنا.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <span className="section-label mb-4">قيمنا</span>
          <h2 className="section-title">ما يميزنا</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {[
            { icon: Award, title: 'الجودة', desc: 'أفضل المكونات دائماً' },
            { icon: Users, title: 'العملاء', desc: 'رضاكم أولويتنا' },
            { icon: Target, title: 'الابتكار', desc: 'نكهات جديدة باستمرار' },
            { icon: Eye, title: 'الشفافية', desc: 'ثقة في كل تفصيلة' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center p-6 rounded-3xl bg-white border border-zinc-100 hover:border-brand-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-4">
                <Icon size={22} />
              </div>
              <h4 className="font-black text-zinc-900 mb-2">{title}</h4>
              <p className="text-sm text-zinc-500">{desc}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="text-center mb-12">
          <span className="section-label mb-4">رحلتنا</span>
          <h2 className="section-title">محطات مهمة</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map(({ year, title, desc }) => (
            <div key={year} className="relative card p-6 text-right hover:shadow-soft transition-all group">
              <span className="text-4xl font-black text-brand-100 group-hover:text-brand-200 transition-colors absolute top-4 left-4">
                {year}
              </span>
              <div className="relative z-10 pt-8">
                <h4 className="font-black text-zinc-900 text-lg mb-2">{title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
