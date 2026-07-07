import { useEffect, useState } from 'react';
import { useProductStore } from '../store/useProductStore';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, X } from 'lucide-react';

const Menu = () => {
  const { products, fetchProducts, isLoading } = useProductStore();
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const categories = ['الكل', ...new Set(products.map((p) => p.category))];

  const filteredProducts = products
    .filter((p) => {
      const matchesCategory = selectedCategory === 'الكل' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch && !p.isHidden;
    })
    .sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-surface-muted">
      {/* Page Header */}
      <div className="page-hero mesh-bg border-b border-zinc-100">
        <div className="section-wrap text-center">
          <span className="section-label mb-4">YOU 4 YOU</span>
          <h1 className="section-title mb-4">قائمة الطعام</h1>
          <p className="section-desc max-w-lg mx-auto">
            اختر وجبتك المفضلة واستمتع بالمذاق الرائع
          </p>
        </div>
      </div>

      <div className="section-wrap py-12">
        {/* Search & Filters */}
        <div className="card p-4 md:p-6 mb-10">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
            <div className="relative flex-grow">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
              <input
                type="text"
                placeholder="ابحث عن منتج..."
                className="input-field !pr-12 !bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-zinc-400 shrink-0">
              <SlidersHorizontal size={18} />
              <span className="text-sm font-bold">الفئة:</span>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-brand-50 hover:text-brand-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        {!isLoading && (
          <p className="text-sm text-zinc-500 font-bold mb-6 text-right">
            {filteredProducts.length} منتج
            {selectedCategory !== 'الكل' && ` في "${selectedCategory}"`}
          </p>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="aspect-[3/4] bg-zinc-200 animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 card">
            <div className="w-20 h-20 rounded-3xl bg-zinc-100 flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-zinc-400" />
            </div>
            <h3 className="text-2xl font-black text-zinc-700 mb-2">لا توجد منتجات</h3>
            <p className="text-zinc-500 mb-6">جرب تغيير البحث أو الفئة</p>
            <button
              onClick={() => {
                setSelectedCategory('الكل');
                setSearchQuery('');
              }}
              className="btn-outline"
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
