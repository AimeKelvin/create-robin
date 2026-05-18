import { NavLink } from 'react-router-dom';
import { Boxes, FolderTree, LayoutDashboard } from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Products', icon: Boxes },
  { to: '/categories', label: 'Categories', icon: FolderTree },
];

export default function Sidebar() {
  return (
    <aside className="border-r border-slate-200 bg-white p-4 md:min-h-screen md:w-64">
      <nav className="grid gap-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold ${isActive ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-100'}`
          }>
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
