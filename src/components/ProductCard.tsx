import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="card group overflow-hidden flex flex-col h-full hover:shadow-soft hover:-translate-y-1 transition-all duration-500">
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 rounded-lg bg-brand-500 text-white text-xs font-black shadow-lg">
              جديد
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-3 py-1 rounded-lg bg-amber-400 text-zinc-900 text-xs font-black shadow-lg flex items-center gap-1">
              <Star size={11} fill="currentColor" />
              الأكثر مبيعاً
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <span className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur text-xs font-bold text-zinc-700">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow text-right">
        <div className="flex justify-between items-start gap-3 mb-2">
          <h3 className="text-lg font-black text-zinc-900 group-hover:text-brand-600 transition-colors leading-snug">
            {product.name}
          </h3>
          <span className="text-lg font-black text-brand-600 whitespace-nowrap">
            {product.price.toFixed(3)} <span className="text-xs font-bold text-zinc-400">ر.ع</span>
          </span>
        </div>

        <p className="text-zinc-500 text-sm mb-4 leading-relaxed line-clamp-2 flex-grow">
          {product.description}
        </p>

        {product.options.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 justify-end">
            {product.options.map((option) => (
              <span
                key={option}
                className="text-[10px] font-bold px-2.5 py-1 bg-zinc-100 text-zinc-500 rounded-md"
              >
                {option}
              </span>
            ))}
          </div>
        )}

        <button className="w-full mt-auto flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-zinc-900 text-white font-bold text-sm hover:bg-amber-400 hover:text-zinc-950 transition-all duration-300 active:scale-[0.98]">
          <ShoppingCart size={17} />
          أضف للسلة
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
