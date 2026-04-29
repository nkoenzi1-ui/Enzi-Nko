import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { HERO_CONTENT, STATS, BENEFITS, PROGRAMS, TRAINERS, PRICING, SCHEDULE } from '../constants';

interface AdminContextType {
  user: User | null;
  loading: boolean;
  settings: any;
  updateSettings: (newSettings: any) => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });

    const settingsRef = doc(db, 'settings', 'global');
    const unsubscribeSettings = onSnapshot(settingsRef, (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data());
      } else {
        const initialSettings = {
          heroTitle: HERO_CONTENT.title,
          heroSubtitle: HERO_CONTENT.subtitle,
          heroDescription: HERO_CONTENT.description,
          phone: "+7 (999) 000-00-00",
          whatsapp: "+7 (999) 000-00-00",
          telegram: "https://t.me/titanelite",
          instagram: "https://instagram.com/titanelite",
          address: "ул. Баумана 45, Москва",
          workingHours: "Пн-Пт: 07:00-23:00, Сб-Вс: 09:00-21:00",
          email: "elite@titan-fitness.ru",
          mapEmbedUrl: ""
        };
        // Only attempt to initialize if user is potentially an admin
        if (auth.currentUser) {
          setDoc(settingsRef, initialSettings).catch(e => console.error("Initial settings save failed:", e));
        }
        setSettings(initialSettings);
      }
    }, (error) => {
      console.warn("Settings fetch failed (likely guest access):", error.message);
      // Fallback for guests if something goes wrong with public read
      setSettings({
        heroTitle: HERO_CONTENT.title,
        heroSubtitle: HERO_CONTENT.subtitle,
        heroDescription: HERO_CONTENT.description,
      });
    });

    return () => {
      unsubscribeAuth();
      unsubscribeSettings();
    };
  }, []);

  const updateSettings = async (newSettings: any) => {
    await setDoc(doc(db, 'settings', 'global'), newSettings, { merge: true });
  };

  return (
    <AdminContext.Provider value={{ user, loading, settings, updateSettings }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
