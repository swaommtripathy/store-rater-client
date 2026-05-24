// 1. Fixed the ReactNode import to use 'import type' for verbatimModuleSyntax
import { type ReactNode, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Menu, Search } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
}

export const DashboardLayout = ({ children, title }: DashboardLayoutProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout, user } = useAuth();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#fcfdfe]">
      {/* Sidebar */}
      <aside className={`hidden md:flex bg-white border-r border-slate-100 flex-col p-6 fixed h-full transition-all ${collapsed ? 'md:w-20' : 'md:w-72'}`}>
        <div className="mb-12">
          <div className="flex items-center gap-3 justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-indigo-100">
                SR
              </div>
              {!collapsed && <span className="text-xl font-black text-slate-900 tracking-tighter">StoreRater.</span>}
            </div>
            <button onClick={() => setCollapsed((s) => !s)} aria-label="Toggle sidebar" className="p-2 rounded-md hover:bg-slate-50">
              <Menu size={18} />
            </button>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-4">Main Menu</p>
          <a href="/dashboard" className={`flex items-center gap-4 px-4 py-3 ${collapsed ? 'justify-center' : ''} bg-indigo-50 text-indigo-600 rounded-2xl font-bold transition-all`}>
            <Search size={16} />
            {!collapsed && <span>Dashboard</span>}
          </a>
          
          {/* 3. Safe check for user role */}
          {user?.role === 'admin' && (
            <a href="/admin/users" className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:bg-slate-50 rounded-2xl font-bold transition-all">
              Platform Admin
            </a>
          )}
        </nav>

        <div className="pt-8 border-t border-slate-50">
          <button 
            onClick={logout} 
            className={`w-full px-4 py-3 text-rose-500 font-black hover:bg-rose-50 rounded-2xl transition-all text-left flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}
          >
            {!collapsed ? <span>Sign Out</span> : <span>⤴</span>}
          </button>
        </div>
      </aside>

      {/* Mobile topbar */}
      <div className="md:hidden w-full bg-white border-b border-slate-100 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="p-2 rounded-md hover:bg-slate-50">
            <Menu size={18} />
          </button>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black">SR</div>
        </div>
        <div className="text-sm font-medium text-slate-700">{title}</div>
        <div />
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black">SR</div>
                <span className="text-xl font-black text-slate-900 tracking-tighter">StoreRater.</span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="p-2">Close</button>
            </div>
            <nav className="space-y-3">
              <a href="/dashboard" className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-2xl font-bold">Dashboard</a>
              {user?.role === 'admin' && (
                <a href="/admin/users" className="block px-3 py-2 text-slate-600 rounded-2xl font-bold">Platform Admin</a>
              )}
              <button onClick={logout} className="mt-6 w-full px-4 py-3 text-rose-500 font-black hover:bg-rose-50 rounded-2xl">Sign Out</button>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-1 p-6 ${collapsed ? 'md:ml-20' : 'md:ml-72'}`}>
        <header className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{title}</h1>
          <p className="text-slate-400 mt-2 font-medium">Hello, {user?.name || 'User'}</p>
        </header>
        {children}
      </main>
    </div>
  );
};