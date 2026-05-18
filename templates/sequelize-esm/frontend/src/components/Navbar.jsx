import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">create-robin</p>
          <h1 className="text-lg font-black text-slate-950">__PROJECT_NAME__</h1>
        </div>
        <button onClick={logout} className="btn-light flex items-center gap-2 py-2">
          <LogOut size={16} /> Logout {user?.name ? `(${user.name})` : ''}
        </button>
      </div>
    </header>
  );
}
