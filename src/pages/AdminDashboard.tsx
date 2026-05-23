import { useEffect, useState, useCallback } from 'react';
import api from '../lib/axios';
import { DashboardLayout } from '../components/DashboardLayout';
import type { User, Store } from '../types';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'stores'>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const endpoint = activeTab === 'users' ? '/users' : '/stores';
      const res = await api.get(endpoint);
      if (activeTab === 'users') setUsers(res.data || []);
      else setStores(res.data || []);
    } catch (err: any) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Derived stats for the metric cards
  const totalUsers = users.length;
  const totalStores = stores.length;
  const globalAvg = stores.length > 0 
    ? (stores.reduce((acc, s) => acc + (s.averageRating || 0), 0) / stores.length).toFixed(1) 
    : '0.0';

  return (
    <DashboardLayout title="Admin Overview">
      {/* 1. Metric Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <StatCard label="Total Platform Users" value={totalUsers} color="text-slate-900" />
        <StatCard label="Active Stores" value={totalStores} color="text-slate-900" />
        <StatCard label="Network Average" value={`★ ${globalAvg}`} color="text-indigo-600" />
      </div>

      {/* 2. Content Container */}
      <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 overflow-hidden">
        {/* Tab Header */}
        <div className="flex px-10 pt-8 border-b border-slate-50 gap-10">
          {['users', 'stores'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`pb-6 text-xs font-black uppercase tracking-[0.2em] transition-all relative ${
                activeTab === tab ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Dynamic Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest pl-10">
                  {activeTab === 'users' ? 'User Details' : 'Store Info'}
                </th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">
                  {activeTab === 'users' ? 'Access Role' : 'Performance'}
                </th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right pr-10">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr><td colSpan={3} className="p-20 text-center animate-pulse text-slate-400 font-medium">Loading platform data...</td></tr>
              ) : activeTab === 'users' ? (
                users.length > 0 ? users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-6 pl-10">
                      <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{u.name}</p>
                      <p className="text-sm text-slate-400 font-medium">{u.email}</p>
                    </td>
                    <td className="p-6 text-center">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm ${
                        u.role === 'admin' ? 'bg-indigo-50 text-indigo-600' : 
                        u.role === 'store_owner' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {u.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="p-6 text-right pr-10">
                      <button className="text-slate-300 hover:text-rose-500 font-bold text-xs uppercase tracking-widest transition-colors">Delete</button>
                    </td>
                  </tr>
                )) : <EmptyState message="No users found in the database." />
              ) : (
                stores.length > 0 ? stores.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-6 pl-10">
                      <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{s.name}</p>
                      <p className="text-sm text-slate-400 font-medium">{s.city}, {s.state}</p>
                    </td>
                    <td className="p-6 text-center">
                      <div className="inline-flex items-center gap-1.5 bg-indigo-50 px-4 py-1.5 rounded-full">
                        <span className="text-indigo-600 font-black text-sm">★ {Number(s.averageRating || 0).toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="p-6 text-right pr-10">
                      <button className="text-indigo-600 hover:text-indigo-800 font-bold text-xs uppercase tracking-widest transition-colors">Edit Store</button>
                    </td>
                  </tr>
                )) : <EmptyState message="No stores registered yet." />
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

// --- Sub-Components ---

const StatCard = ({ label, value, color }: any) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
    <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</p>
    <h3 className={`text-4xl font-black tracking-tight ${color}`}>{value}</h3>
  </div>
);

const EmptyState = ({ message }: { message: string }) => (
  <tr>
    <td colSpan={3} className="p-20 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-50 rounded-2xl mb-4 text-slate-300 text-2xl font-bold">!</div>
      <p className="text-slate-400 font-medium">{message}</p>
    </td>
  </tr>
);