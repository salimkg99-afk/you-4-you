import { create } from 'zustand';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export interface ContactSettings {
  phone: string;
  whatsapp: string;
  location: string;
  workingHours: string;
  instagram: string;
  email: string;
}

interface SettingsState {
  settings: ContactSettings;
  isLoading: boolean;
  error: string | null;
  fetchSettings: () => Promise<void>;
  updateSettings: (newSettings: ContactSettings) => Promise<void>;
}

const defaultSettings: ContactSettings = {
  phone: '94679999',
  whatsapp: 'https://wa.me/96894679999',
  location: 'مسقط، سلطنة عمان',
  workingHours: 'يومياً 10:00 ص — 12:00 م',
  instagram: 'https://www.instagram.com/you_4.you?utm_source=qr&wa_status_inline=true',
  email: 'info@you4you.com',
};

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: defaultSettings,
  isLoading: false,
  error: null,

  fetchSettings: async () => {
    set({ isLoading: true });
    if (!isFirebaseConfigured) {
      try {
        const stored = localStorage.getItem('contact_settings');
        if (stored) {
          set({ settings: { ...defaultSettings, ...JSON.parse(stored) }, isLoading: false });
        } else {
          set({ settings: defaultSettings, isLoading: false });
        }
      } catch (err: any) {
        set({ error: err.message, isLoading: false });
      }
      return;
    }

    try {
      const docRef = doc(db, 'settings', 'contact');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        set({ settings: { ...defaultSettings, ...docSnap.data() } as ContactSettings, isLoading: false });
      } else {
        // Initialize doc with default settings
        await setDoc(docRef, defaultSettings);
        set({ settings: defaultSettings, isLoading: false });
      }
    } catch (err: any) {
      console.error('Error fetching settings:', err);
      set({ error: err.message, isLoading: false });
    }
  },

  updateSettings: async (newSettings) => {
    set({ isLoading: true });
    if (!isFirebaseConfigured) {
      try {
        localStorage.setItem('contact_settings', JSON.stringify(newSettings));
        set({ settings: newSettings, isLoading: false });
      } catch (err: any) {
        set({ error: err.message, isLoading: false });
      }
      return;
    }

    try {
      const docRef = doc(db, 'settings', 'contact');
      await setDoc(docRef, newSettings);
      set({ settings: newSettings, isLoading: false });
    } catch (err: any) {
      console.error('Error updating settings:', err);
      set({ error: err.message, isLoading: false });
    }
  },
}));
