import { create } from 'zustand';
import { Product } from '../types/product';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, doc, deleteDoc, query, orderBy } from 'firebase/firestore';

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  unsubscribeListener: (() => void) | null;
  fetchProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id' | 'order'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  reorderProducts: (productIds: string[]) => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  isLoading: false,
  error: null,
  unsubscribeListener: null,

  fetchProducts: async () => {
    if (get().unsubscribeListener) return;

    set({ isLoading: true });

    if (!isFirebaseConfigured) {
      try {
        const stored = localStorage.getItem('mock_products');
        if (stored) {
          const data = JSON.parse(stored);
          set({ products: data.sort((a: any, b: any) => (a.order || 0) - (b.order || 0)), isLoading: false, error: null });
        } else {
          set({ products: [], isLoading: false, error: null });
        }
      } catch (error: any) {
        console.error('Error fetching mock products:', error);
        set({ error: error.message, isLoading: false });
      }
      return;
    }

    try {
      const q = query(collection(db, 'products'), orderBy('order', 'asc'));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const productsList: Product[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            productsList.push({
              id: docSnap.id,
              name: data.name || '',
              description: data.description || '',
              price: data.price || 0,
              image: data.image || '',
              category: data.category || '',
              options: data.options || [],
              isNew: data.isNew || false,
              isBestSeller: data.isBestSeller || false,
              isHidden: data.isHidden || false,
              order: data.order ?? 0,
            });
          });
          set({ products: productsList, isLoading: false, error: null });
        },
        (error) => {
          console.error('Error fetching products:', error);
          set({ error: 'Failed to fetch products', isLoading: false });
        }
      );

      set({ unsubscribeListener: unsubscribe });
    } catch (error) {
      console.error(error);
      set({ error: 'Failed to initialize products listener', isLoading: false });
    }
  },

  addProduct: async (product) => {
    if (!isFirebaseConfigured) {
      try {
        const currentProducts = get().products;
        const nextOrder = currentProducts.length > 0 ? Math.max(...currentProducts.map(p => p.order || 0)) + 1 : 0;
        const newProduct = { ...product, id: Math.random().toString(36).substring(2, 9), order: nextOrder } as Product;
        const updated = [...currentProducts, newProduct];
        localStorage.setItem('mock_products', JSON.stringify(updated));
        set({ products: updated });
      } catch (error) {
        console.error('Error adding mock product:', error);
        set({ error: 'Failed to add product' });
      }
      return;
    }

    try {
      const currentProducts = get().products;
      const nextOrder = currentProducts.length > 0 ? Math.max(...currentProducts.map(p => p.order)) + 1 : 0;
      await addDoc(collection(db, 'products'), {
        ...product,
        order: nextOrder,
      });
    } catch (error) {
      console.error('Error adding product:', error);
      set({ error: 'Failed to add product' });
    }
  },

  updateProduct: async (id, updatedFields) => {
    if (!isFirebaseConfigured) {
      try {
        const currentProducts = get().products;
        const updatedList = currentProducts.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
        localStorage.setItem('mock_products', JSON.stringify(updatedList));
        set({ products: updatedList });
      } catch (error) {
        console.error('Error updating mock product:', error);
        set({ error: 'Failed to update product' });
      }
      return;
    }

    try {
      const productRef = doc(db, 'products', id);
      await updateDoc(productRef, updatedFields);
    } catch (error) {
      console.error('Error updating product:', error);
      set({ error: 'Failed to update product' });
    }
  },

  deleteProduct: async (id) => {
    if (!isFirebaseConfigured) {
      try {
        const currentProducts = get().products;
        const updatedList = currentProducts.filter((p) => p.id !== id);
        localStorage.setItem('mock_products', JSON.stringify(updatedList));
        set({ products: updatedList });
      } catch (error) {
        console.error('Error deleting mock product:', error);
        set({ error: 'Failed to delete product' });
      }
      return;
    }

    try {
      const productRef = doc(db, 'products', id);
      await deleteDoc(productRef);
    } catch (error) {
      console.error('Error deleting product:', error);
      set({ error: 'Failed to delete product' });
    }
  },

  reorderProducts: async (productIds) => {
    if (!isFirebaseConfigured) {
      try {
        const currentProducts = get().products;
        const updatedList = [...currentProducts];
        productIds.forEach((id, index) => {
          const prod = updatedList.find(p => p.id === id);
          if (prod) prod.order = index;
        });
        localStorage.setItem('mock_products', JSON.stringify(updatedList));
        set({ products: updatedList });
      } catch (error) {
        console.error('Error reordering mock products:', error);
        set({ error: 'Failed to reorder products' });
      }
      return;
    }

    try {
      const updatePromises = productIds.map((id, index) => {
        const productRef = doc(db, 'products', id);
        return updateDoc(productRef, { order: index });
      });
      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Error reordering products:', error);
      set({ error: 'Failed to reorder products' });
    }
  },
}));
