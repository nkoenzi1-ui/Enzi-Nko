import { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import { signInWithGoogle, auth } from '../lib/firebase';
import { 
  Users, 
  Settings, 
  Image as ImageIcon, 
  Layout, 
  LogOut, 
  ExternalLink,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import TrainerManager from '../components/admin/TrainerManager';
import SettingsManager from '../components/admin/SettingsManager';
import GalleryManager from '../components/admin/GalleryManager';
import NutritionManager from '../components/admin/NutritionManager';
import WorkoutManager from '../components/admin/WorkoutManager';
import DiagnosticsManager from '../components/admin/DiagnosticsManager';
import BodyScannerManager from '../components/admin/BodyScannerManager';

export default function AdminDashboard() {
  const { user, loading } = useAdmin();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  if (loading) return <div className="min-h-screen bg-dark flex items-center justify-center text-white font-display">Загрузка...</div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center p-6">
        <div className="glass-card max-w-md w-full text-center">
          <h1 className="text-3xl font-black mb-6 uppercase tracking-tighter">Вход в панель управления</h1>
          <p className="text-gray-400 mb-8">Только авторизованные администраторы имеют доступ к этому разделу.</p>
          <button 
            onClick={signInWithGoogle}
            className="btn-primary w-full"
          >
            Войти через Google
          </button>
        </div>
      </div>
    );
  }

  const menuItems = [
    { label: 'Анкеты клиентов', path: '/admin/diagnostics', icon: Users },
    { label: 'AI Сканеры', path: '/admin/scanner', icon: Layout },
    { label: 'Тренеры', path: '/admin/trainers', icon: Users },
    { label: 'Планы питания', path: '/admin/nutrition', icon: Layout },
    { label: 'Тренировки', path: '/admin/workouts', icon: Layout },
    { label: 'Галерея', path: '/admin/gallery', icon: ImageIcon },
    { label: 'Настройки сайта', path: '/admin/settings', icon: Settings },
    { label: 'Программы & Тарифы', path: '/admin/content', icon: Layout },
  ];

  return (
    <div className="min-h-screen bg-dark text-white flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-dark-lighter border-r border-white/5 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-10 overflow-hidden">
            <div className="w-8 h-8 bg-primary rounded shadow-lg shadow-primary/20 shrink-0" />
            <span className="font-display font-black text-xl tracking-tighter uppercase">ADMIN<span className="text-primary">CORE</span></span>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between p-3 rounded-xl transition-all ${location.pathname === item.path ? 'bg-primary text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} />
                  <span className="text-sm font-bold uppercase tracking-widest">{item.label}</span>
                </div>
                <ChevronRight size={16} />
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/5 space-y-4">
            <a 
              href="/" 
              className="flex items-center gap-3 p-3 text-secondary hover:translate-x-1 transition-transform text-sm font-bold uppercase tracking-widest"
            >
              <ExternalLink size={20} />
              На сайт
            </a>
            <button 
              onClick={() => auth.signOut()}
              className="flex items-center gap-3 p-3 text-red-500 hover:translate-x-1 transition-transform text-sm font-bold uppercase tracking-widest w-full text-left"
            >
              <LogOut size={20} />
              Выйти
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <header className="h-20 bg-dark/50 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-8 shrink-0">
          <button 
            className="lg:hidden p-2 text-gray-400"
            onClick={() => setSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X /> : <Menu />}
          </button>
          <div className="flex items-center gap-4 ml-auto">
             <div className="text-right hidden sm:block">
               <div className="text-sm font-bold">{user.displayName}</div>
               <div className="text-[10px] text-gray-500 uppercase tracking-widest">Administrator</div>
             </div>
             <img src={user.photoURL || ''} className="w-10 h-10 rounded-full border border-white/10" alt="Admin" referrerPolicy="no-referrer" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Routes>
            <Route path="/" element={<div className="flex items-center justify-center h-full text-gray-500 font-display uppercase tracking-widest">Выберите раздел для редактирования</div>} />
            <Route path="/diagnostics" element={<DiagnosticsManager />} />
            <Route path="/scanner" element={<BodyScannerManager />} />
            <Route path="/trainers" element={<TrainerManager />} />
            <Route path="/nutrition" element={<NutritionManager />} />
            <Route path="/workouts" element={<WorkoutManager />} />
            <Route path="/settings" element={<SettingsManager />} />
            <Route path="/gallery" element={<GalleryManager />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
