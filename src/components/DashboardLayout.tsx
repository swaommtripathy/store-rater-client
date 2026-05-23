// 1. Fixed the ReactNode import to use 'import type' for verbatimModuleSyntax
import { type ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
}

export const DashboardLayout = ({ children, title }: DashboardLayoutProps) => {
  
  const { logout, user } = useAuth();

  return (
    <div className="flex min-h-screen bg-[#fcfdfe]">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col p-8 fixed h-full">
        <div className="mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-indigo-100">
              SR
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tighter">StoreRater.</span>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-4">Main Menu</p>
          <a href="/dashboard" className="flex items-center gap-4 px-4 py-4 bg-indigo-50 text-indigo-600 rounded-2xl font-bold transition-all">
            Dashboard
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
            className="w-full px-4 py-4 text-rose-500 font-black hover:bg-rose-50 rounded-2xl transition-all text-left flex items-center gap-3"
          >
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-1 p-12">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{title}</h1>
          <p className="text-slate-400 mt-2 font-medium">Hello, {user?.name || 'User'}</p>
        </header>
        {children}
      </main>
    </div>
  );
};