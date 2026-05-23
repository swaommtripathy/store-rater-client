import { useEffect, useState, type JSXElementConstructor, type Key, type ReactElement, type ReactNode, type ReactPortal } from 'react';
import api from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import type { Store } from '../types';

export const OwnerDashboard = () => {
  const { user } = useAuth();
  const [store, setStore] = useState<Store | null>(null);

  useEffect(() => {
    api.get(`/stores/owner/${user?.id}`).then((res) => setStore(res.data));
  }, [user]);

  if (!store) return <div className="p-8 text-center">Loading your store data...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">{store.name}</h1>
          <p className="text-gray-500">{store.address}, {store.city}</p>
        </header>

        {/* Metric Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8 inline-block min-w-[250px]">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Overall Rating</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-5xl font-black text-gray-800">
              {Number(store.averageRating || 0).toFixed(1)}
            </span>
            <span className="text-3xl text-yellow-400">★</span>
          </div>
          <p className="text-sm text-gray-400 mt-2">Based on {store.ratings?.length || 0} reviews</p>
        </div>

        {/* Feedback List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <h2 className="font-bold text-gray-800">User Feedback</h2>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs uppercase text-gray-400 font-bold border-b border-gray-100">
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {store.ratings?.map((r: { id: Key | null | undefined; user: { name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }; rating: number; }) => (
                <tr key={r.id} className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4 font-medium text-gray-700">{r.user?.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>{i < r.rating ? '★' : '☆'}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date().toLocaleDateString()} {/* Replace with r.createdAt if available */}
                  </td>
                </tr>
              ))}
              {(!store.ratings || store.ratings.length === 0) && (
                <tr>
                  <td colSpan={3} className="px-6 py-10 text-center text-gray-400">
                    No ratings submitted yet for your store.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};