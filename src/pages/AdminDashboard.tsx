import { useEffect, useState, useCallback } from 'react';
import api from '../lib/axios';
import { DashboardLayout } from '../components/DashboardLayout';
import type { User, Store } from '../types';
import { Users, Store as StoreIcon, Star, Search } from 'lucide-react';
import ChartCard from '../components/ChartCard';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'stores'>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 8;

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

  // Client-side search + pagination
  const items = activeTab === 'users' ? users : stores;
  const filtered = items.filter((it: any) => {
    if (!query) return true;
    const q = query.toLowerCase();
    if (activeTab === 'users') return `${it.name} ${it.email}`.toLowerCase().includes(q);
    return `${it.name} ${it.city} ${it.state}`.toLowerCase().includes(q);
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const displayed = filtered.slice((page - 1) * pageSize, page * pageSize);

  // Sample trend data for chart (last 7 days) using store averages or fallback sample
  const labels = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  });
  const base = Number(globalAvg) || 3.5;
  const trendData = labels.map((_, i) => Number((base + (Math.sin(i) * 0.2) + (i * 0.02)).toFixed(2)));

  return (
    <DashboardLayout title="Admin Overview">
      {/* 1. Metric Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <StatCard icon={<Users size={20} />} label="Total Platform Users" value={totalUsers} color="text-slate-900" />
        <StatCard icon={<StoreIcon size={20} />} label="Active Stores" value={totalStores} color="text-slate-900" />
        <StatCard icon={<Star size={20} />} label="Network Average" value={`★ ${globalAvg}`} color="text-indigo-600" />
      </div>

      {/* 1.5 Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <ChartCard title="Network Rating (7d)" labels={labels} data={trendData} />
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
          <p className="text-sm font-black text-slate-400 uppercase tracking-wider mb-3">Quick Actions</p>
          <div className="flex gap-4">
            <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold">Create Store</button>
            <button className="px-4 py-2 rounded-lg bg-slate-50">Export CSV</button>
          </div>
        </div>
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
        <div className="px-10 py-6 border-b border-slate-50 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full">
              <Search size={16} />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} className="bg-transparent outline-none text-sm" placeholder="Search users or stores" />
            </div>
          </div>
          <div className="text-sm text-slate-400">{isLoading ? 'Refreshing...' : `${filtered.length} results`}</div>
        </div>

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
              ) : displayed.length > 0 ? (
                displayed.map((it: any) => (
                  <tr key={it.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-6 pl-10">
                      <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{it.name}</p>
                      <p className="text-sm text-slate-400 font-medium">{activeTab === 'users' ? it.email : `${it.city}, ${it.state}`}</p>
                    </td>
                    <td className="p-6 text-center">
                      {activeTab === 'users' ? (
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm ${
                          it.role === 'admin' ? 'bg-indigo-50 text-indigo-600' : 
                          it.role === 'store_owner' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {it.role?.replace('_', ' ')}
                        </span>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 bg-indigo-50 px-4 py-1.5 rounded-full">
                          <span className="text-indigo-600 font-black text-sm">★ {Number(it.averageRating || 0).toFixed(1)}</span>
                        </div>
                      )}
                    </td>
                    <td className="p-6 text-right pr-10">
                      <button className="text-indigo-600 hover:text-indigo-800 font-bold text-xs uppercase tracking-widest transition-colors">{activeTab === 'users' ? 'Manage' : 'Edit Store'}</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={3}><EmptyState message={activeTab === 'users' ? 'No users found.' : 'No stores found.'} /></td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center justify-between p-6">
          <div className="text-sm text-slate-500">Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, filtered.length)} of {filtered.length}</div>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 rounded-md bg-slate-50">Prev</button>
            <div className="px-3 text-sm">{page} / {totalPages}</div>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 rounded-md bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

// --- Sub-Components ---

const StatCard = ({ icon, label, value, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex items-center gap-4">
    <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center text-indigo-600">{icon}</div>
    <div>
      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</p>
      <h3 className={`text-3xl font-black tracking-tight ${color}`}>{value}</h3>
    </div>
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