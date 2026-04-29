import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Save, RefreshCcw } from 'lucide-react';
import { motion } from 'motion/react';

export default function SettingsManager() {
  const { settings, updateSettings } = useAdmin();
  const [localSettings, setLocalSettings] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);

  React.useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateSettings(localSettings);
      alert('Настройки сохранены!');
    } catch (error) {
      console.error(error);
      alert('Ошибка при сохранении');
    } finally {
      setIsSaving(false);
    }
  };

  if (!localSettings) return null;

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-3xl font-black uppercase tracking-tighter text-glow-purple">Настройки сайта</h2>
        <p className="text-white/60 text-sm mt-1">Тексты и контактная информация для главных разделов</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Hero Section */}
        <div className="glass-card gap-6 flex flex-col">
          <h3 className="text-lg font-black uppercase tracking-widest text-primary">Главный экран (Hero)</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Заголовок</label>
              <input 
                value={localSettings.heroTitle || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, heroTitle: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Подзаголовок</label>
              <input 
                value={localSettings.heroSubtitle || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Описание</label>
              <textarea 
                rows={3}
                value={localSettings.heroDescription || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, heroDescription: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none resize-none text-white leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="glass-card gap-6 flex flex-col">
          <h3 className="text-lg font-black uppercase tracking-widest text-secondary">Контакты</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Телефон</label>
              <input 
                value={localSettings.phone || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">WhatsApp</label>
              <input 
                value={localSettings.whatsapp || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, whatsapp: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Instagram</label>
              <input 
                value={localSettings.instagram || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, instagram: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Адрес</label>
              <input 
                value={localSettings.address || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, address: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Режим работы</label>
              <input 
                value={localSettings.workingHours || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, workingHours: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-2">Telegram</label>
              <input 
                value={localSettings.telegram || ''}
                onChange={e => setLocalSettings(prev => ({ ...prev, telegram: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-primary outline-none text-white"
              />
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSaving}
          className="btn-primary w-full py-4 !rounded-2xl flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isSaving ? <RefreshCcw className="animate-spin" /> : <Save />}
          Сохранить настройки
        </button>
      </form>
    </div>
  );
}
