import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Sparkles, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../../lib/firebase';

const AdminLogin = () => {
  const [pin, setPin] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (pin === '4444' || pin === '94679999') {
      localStorage.setItem('admin_session', 'true');
      navigate('/admin/dashboard');
      setLoading(false);
      return;
    }

    // Fallback to firebase if configured
    if (isFirebaseConfigured) {
      try {
        await signInWithEmailAndPassword(auth, 'admin@example.com', pin);
        localStorage.setItem('admin_session', 'true');
        navigate('/admin/dashboard');
        return;
      } catch (err: any) {
        console.error(err);
      }
    }

    setError('رمز الإدارة غير صحيح (الرمز الافتراضي: 4444)');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center mesh-bg px-4 relative">
      <div className="absolute top-6 right-6">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-zinc-600 hover:text-brand-600 transition-colors font-bold text-sm bg-white/80 backdrop-blur-md py-2.5 px-4 rounded-xl shadow-sm border border-zinc-100"
        >
          <ArrowRight size={16} />
          العودة للموقع الرئيسي
        </Link>
      </div>

      <div className="max-w-md w-full card p-10 md:p-12 text-right shadow-soft bg-white/80 backdrop-blur-md">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 flex items-center justify-center shadow-glow">
            <Lock size={28} className="text-white" />
          </div>
        </div>

        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles size={16} className="text-brand-500" />
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">YOU 4 YOU</span>
          </div>
          <h2 className="text-3xl font-black text-zinc-900">لوحة التحكم</h2>
          <p className="text-zinc-500 text-sm mt-1">أدخل رمز الإدارة للمتابعة</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl mb-6 text-center font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-zinc-700 mb-2">
              رمز الدخول (PIN Code)
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="input-field !pr-10 text-center"
                placeholder="أدخل رمز الإدارة"
                dir="ltr"
                maxLength={8}
              />
              <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full !rounded-2xl mt-4 flex justify-center items-center gap-2"
          >
            {loading ? 'جاري التحميل...' : 'دخول المسؤول'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
