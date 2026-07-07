import { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useProductStore } from '../../store/useProductStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Plus, Edit, Trash2, Eye, EyeOff, LogOut, Package, Upload, Check, Settings, Globe } from 'lucide-react';
import { Product } from '../../types/product';
import { auth, storage, isFirebaseConfigured } from '../../lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';

const AdminDashboard = () => {
  const { products, fetchProducts, updateProduct, deleteProduct, addProduct } = useProductStore();
  const { settings, fetchSettings, updateSettings } = useSettingsStore();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [activeTab, setActiveTab] = useState<'products' | 'settings'>('products');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  
  // Track old image if we're replacing it, so we can delete it from Storage on Save
  const [oldImageUrl, setOldImageUrl] = useState<string | null>(null);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState({
    phone: '',
    whatsapp: '',
    location: '',
    workingHours: '',
    instagram: '',
    email: '',
  });

  const [savingSettings, setSavingSettings] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('admin_session') === 'true') {
      setLoadingAuth(false);
      fetchProducts();
      fetchSettings();
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate('/admin/login');
      } else {
        localStorage.setItem('admin_session', 'true');
        setLoadingAuth(false);
        fetchProducts();
        fetchSettings();
      }
    });

    return () => unsubscribe();
  }, [fetchProducts, fetchSettings, navigate]);

  useEffect(() => {
    if (settings) {
      setSettingsForm({
        phone: settings.phone || '',
        whatsapp: settings.whatsapp || '',
        location: settings.location || '',
        workingHours: settings.workingHours || '',
        instagram: settings.instagram || '',
        email: settings.email || '',
      });
    }
  }, [settings]);

  const handleLogout = async () => {
    try {
      localStorage.removeItem('admin_session');
      await signOut(auth);
      navigate('/admin/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const isFirebaseStorageUrl = (url: string) => {
    return url.includes('firebasestorage.googleapis.com');
  };

  const deleteStorageImage = async (url: string) => {
    if (!url || !isFirebaseStorageUrl(url)) return;
    try {
      // Decode Firebase Storage path to get file reference
      const fileRef = ref(storage, url);
      await deleteObject(fileRef);
    } catch (error) {
      console.error('Failed to delete image from Firebase Storage:', error);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);

    // Save current image URL to delete later if we save successfully
    if (editingProduct?.image && isFirebaseStorageUrl(editingProduct.image)) {
      setOldImageUrl(editingProduct.image);
    }

    if (!isFirebaseConfigured) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target?.result as string;
        setEditingProduct((prev) => prev ? { ...prev, image: base64String } : null);
        setUploading(false);
        setUploadProgress(null);
      };
      reader.onerror = () => {
        alert('فشل قراءة الصورة');
        setUploading(false);
        setUploadProgress(null);
      };
      reader.readAsDataURL(file);
      return;
    }

    const fileExtension = file.name.split('.').pop();
    const fileName = `menu_images/${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExtension}`;
    const storageRef = ref(storage, fileName);

    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(Math.round(progress));
      },
      (error) => {
        console.error('Upload failed:', error);
        alert('فشل رفع الصورة');
        setUploading(false);
        setUploadProgress(null);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        setEditingProduct((prev) => ({ ...prev, image: downloadURL }));
        setUploading(false);
        setUploadProgress(null);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingProduct?.name || !editingProduct?.category || !editingProduct?.price || !editingProduct?.image) {
      alert('الرجاء تعبئة الحقول الأساسية: الاسم، الفئة، السعر، والصورة');
      return;
    }

    const productPayload: Omit<Product, 'id' | 'order'> = {
      name: editingProduct.name,
      description: editingProduct.description || '',
      price: editingProduct.price,
      image: editingProduct.image,
      category: editingProduct.category,
      options: editingProduct.options || [],
      isNew: editingProduct.isNew || false,
      isBestSeller: editingProduct.isBestSeller || false,
      isHidden: editingProduct.isHidden || false,
    };

    if (editingProduct?.id) {
      await updateProduct(editingProduct.id, productPayload);
      // Delete the old image if replaced
      if (oldImageUrl && oldImageUrl !== editingProduct.image) {
        await deleteStorageImage(oldImageUrl);
      }
    } else {
      await addProduct(productPayload);
    }

    setIsModalOpen(false);
    setEditingProduct(null);
    setOldImageUrl(null);
  };

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSaveSuccess(false);
    try {
      await updateSettings(settingsForm);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('فشل حفظ الإعدادات');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleDelete = async (product: Product) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      if (product.image && isFirebaseStorageUrl(product.image)) {
        await deleteStorageImage(product.image);
      }
      await deleteProduct(product.id);
    }
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-muted">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-muted pt-28 pb-16">
      <div className="section-wrap">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div className="text-right">
            <div className="flex items-center gap-2 mb-1 flex-row-reverse">
              <Package size={20} className="text-brand-500" />
              <span className="text-xs font-bold text-zinc-400 uppercase">Admin</span>
            </div>
            <h1 className="text-3xl font-black text-zinc-900">
              {activeTab === 'products' ? 'إدارة المنتجات' : 'إعدادات الموقع'}
            </h1>
            <p className="text-zinc-500 text-sm">
              {activeTab === 'products' 
                ? 'تحكم في قائمة الطعام والأسعار والصور' 
                : 'تحكم في أرقام التواصل وروابط وسائل التواصل وأوقات العمل'}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/"
              className="btn-secondary !py-3 !px-5 !text-sm !rounded-xl flex items-center gap-2 border border-zinc-200"
            >
              <Globe size={18} />
              الذهاب للموقع
            </Link>
            <button
              onClick={handleLogout}
              className="btn-secondary !py-3 !px-5 !text-sm !rounded-xl flex items-center gap-2 border border-zinc-200 hover:bg-red-50 hover:text-red-600 hover:border-red-100"
            >
              <LogOut size={18} />
              خروج
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-8 bg-zinc-100 p-1.5 rounded-2xl max-w-md mr-0 ml-auto border border-zinc-200/50 flex-row-reverse">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex-grow py-3 px-5 text-sm font-black rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'products'
                ? 'bg-white text-zinc-950 shadow-sm'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <Package size={18} />
            إدارة المنتجات
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-grow py-3 px-5 text-sm font-black rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'settings'
                ? 'bg-white text-zinc-950 shadow-sm'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <Settings size={18} />
            بيانات التواصل
          </button>
        </div>

        {activeTab === 'products' ? (
          <div>
            <div className="flex justify-start mb-6">
              <button
                onClick={() => { 
                  setEditingProduct({
                    name: '',
                    description: '',
                    price: 0,
                    category: '',
                    image: '',
                    options: [],
                    isNew: false,
                    isBestSeller: false,
                    isHidden: false
                  }); 
                  setOldImageUrl(null);
                  setIsModalOpen(true); 
                }}
                className="btn-primary !py-3 !px-5 !text-sm !rounded-xl"
              >
                <Plus size={18} />
                إضافة منتج جديد
              </button>
            </div>

            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead>
                    <tr className="bg-zinc-50 border-b border-zinc-100">
                      <th className="px-6 py-4 font-black text-zinc-600 text-sm">المنتج</th>
                      <th className="px-6 py-4 font-black text-zinc-600 text-sm">الفئة</th>
                      <th className="px-6 py-4 font-black text-zinc-600 text-sm">السعر</th>
                      <th className="px-6 py-4 font-black text-zinc-600 text-sm">الحالة</th>
                      <th className="px-6 py-4 font-black text-zinc-600 text-sm">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50">
                    {products.sort((a, b) => a.order - b.order).map((product) => (
                      <tr key={product.id} className="hover:bg-brand-50/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3 justify-end">
                            <div className="text-right">
                              <div className="font-bold text-zinc-900 text-sm">{product.name}</div>
                              <div className="text-xs text-zinc-400">{product.description?.substring(0, 30)}...</div>
                            </div>
                            {product.image && (
                              <img src={product.image} className="w-11 h-11 rounded-xl object-cover border border-zinc-100" alt="" />
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-zinc-600 text-sm">{product.category}</td>
                        <td className="px-6 py-4 font-black text-brand-600 text-sm">{(product.price || 0).toFixed(3)} ر.ع</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-1.5 justify-end flex-wrap">
                            {product.isNew && <span className="bg-brand-50 text-brand-600 text-[10px] px-2 py-0.5 rounded-md font-black">جديد</span>}
                            {product.isBestSeller && <span className="bg-amber-50 text-amber-600 text-[10px] px-2 py-0.5 rounded-md font-black">مبيعاً</span>}
                            {product.isHidden && <span className="bg-zinc-100 text-zinc-400 text-[10px] px-2 py-0.5 rounded-md font-black">مخفي</span>}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-1 justify-end">
                            <button
                              onClick={() => updateProduct(product.id, { isHidden: !product.isHidden })}
                              className="p-2 rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-brand-600 transition-all"
                            >
                              {product.isHidden ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                            <button
                              onClick={() => { 
                                setEditingProduct(product); 
                                setOldImageUrl(null);
                                setIsModalOpen(true); 
                              }}
                              className="p-2 rounded-lg text-zinc-400 hover:bg-amber-50 hover:text-amber-600 transition-all"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(product)}
                              className="p-2 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-red-500 transition-all"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="card max-w-2xl mx-auto p-8 md:p-10">
            <h2 className="text-xl font-black text-zinc-950 mb-6 text-right flex items-center justify-end gap-2">
              <Settings size={20} className="text-brand-500" />
              تعديل بيانات التواصل معنا
            </h2>

            {saveSuccess && (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 text-sm p-4 rounded-xl mb-6 text-center font-bold flex items-center justify-center gap-2">
                <Check size={18} />
                تم حفظ التغييرات بنجاح!
              </div>
            )}

            <form onSubmit={handleSettingsSubmit} className="space-y-6 text-right">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">رقم الهاتف للتواصل</label>
                  <input
                    type="text"
                    required
                    className="input-field !py-3"
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">رابط أو رقم الواتساب</label>
                  <input
                    type="text"
                    required
                    placeholder="https://wa.me/96894679999"
                    className="input-field !py-3 font-mono text-xs"
                    value={settingsForm.whatsapp}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">رابط الإنستجرام</label>
                  <input
                    type="url"
                    required
                    className="input-field !py-3 font-mono text-xs"
                    value={settingsForm.instagram}
                    onChange={(e) => setSettingsForm({ ...settingsForm, instagram: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">ساعات العمل</label>
                  <input
                    type="text"
                    required
                    placeholder="يومياً 10:00 ص — 12:00 م"
                    className="input-field !py-3"
                    value={settingsForm.workingHours}
                    onChange={(e) => setSettingsForm({ ...settingsForm, workingHours: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">الموقع (العنوان)</label>
                  <input
                    type="text"
                    required
                    className="input-field !py-3"
                    value={settingsForm.location}
                    onChange={(e) => setSettingsForm({ ...settingsForm, location: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    className="input-field !py-3 font-mono text-xs"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="btn-primary w-full !rounded-2xl !py-4 font-bold disabled:opacity-50"
              >
                {savingSettings ? 'جاري الحفظ...' : 'حفظ جميع التغييرات'}
              </button>
            </form>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-2xl shadow-2xl animate-fade-up overflow-hidden bg-white">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center flex-row-reverse">
              <h3 className="text-xl font-black">{editingProduct?.id ? 'تعديل منتج' : 'إضافة منتج جديد'}</h3>
              <button onClick={() => { setIsModalOpen(false); setEditingProduct(null); }} className="text-zinc-400 hover:text-zinc-600 font-bold text-sm">إغلاق</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5 text-right">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold mb-2">اسم المنتج</label>
                  <input
                    type="text"
                    required
                    className="input-field !py-3"
                    value={editingProduct?.name || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">السعر (ر.ع)</label>
                  <input
                    type="number"
                    step="0.001"
                    required
                    className="input-field !py-3"
                    value={editingProduct?.price || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold mb-2">الفئة</label>
                  <input
                    type="text"
                    required
                    placeholder="وجبات، مشروبات، حلويات..."
                    className="input-field !py-3"
                    value={editingProduct?.category || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">صورة المنتج</label>
                  <div className="flex gap-2">
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className="btn-secondary flex-grow !py-3 !px-4 !text-sm !rounded-xl flex items-center justify-center gap-2 border border-zinc-200"
                    >
                      {uploading ? (
                        <>جاري الرفع ({uploadProgress}%)</>
                      ) : (
                        <>
                          <Upload size={16} />
                          رفع صورة جديدة
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">رابط الصورة (أو سيتم تحديثه تلقائياً عند الرفع)</label>
                <input
                  type="text"
                  required
                  placeholder="https://example.com/image.jpg"
                  className="input-field !py-3 font-mono text-xs"
                  value={editingProduct?.image || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                />
              </div>

              {editingProduct?.image && (
                <div className="flex justify-center border border-zinc-100 p-2 rounded-xl bg-zinc-50">
                  <img
                    src={editingProduct.image}
                    alt="معاينة"
                    className="h-32 object-contain rounded-lg"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-bold mb-2">الوصف</label>
                <textarea
                  className="input-field !py-3 resize-none"
                  rows={3}
                  value={editingProduct?.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                />
              </div>
              <div className="flex gap-6 justify-end">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-bold">
                  <input
                    type="checkbox"
                    checked={editingProduct?.isNew || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isNew: e.target.checked })}
                    className="rounded text-brand-500 focus:ring-brand-500"
                  />
                  جديد
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm font-bold">
                  <input
                    type="checkbox"
                    checked={editingProduct?.isBestSeller || false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isBestSeller: e.target.checked })}
                    className="rounded text-brand-500 focus:ring-brand-500"
                  />
                  الأكثر مبيعاً
                </label>
              </div>
              <button
                type="submit"
                disabled={uploading}
                className="btn-primary w-full !rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editingProduct?.id ? 'حفظ التغييرات' : 'إضافة المنتج'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
