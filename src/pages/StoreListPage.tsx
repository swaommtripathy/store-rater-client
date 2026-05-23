import { useEffect, useState, useCallback } from 'react';
import api from '../lib/axios';
import { RatingModal } from '../components/RatingModal';
import type { Store } from '../types/index';

export const StoreListPage = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Wrap fetch in useCallback so it can be passed to the modal
  const fetchStores = useCallback(async () => {
    try {
      const res = await api.get('/stores');
      setStores(res.data || []);
    } catch (error) {
      console.error("Failed to fetch stores:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStores();
  }, [fetchStores]);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Registered Stores</h1>
          <span className="text-sm text-gray-500 font-medium bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
            {stores.length} Stores Available
          </span>
        </header>

        {isLoading ? (
          /* 2. Loading Skeleton state */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 bg-gray-200 animate-pulse rounded-xl"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map(store => (
              <div key={store.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                <h2 className="text-xl font-bold text-gray-800 mb-1">{store.name}</h2>
                <p className="text-gray-500 text-sm mb-4 line-clamp-1">{store.address}, {store.city}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1.5">
                    <span className="text-yellow-500 text-lg">★</span>
                    <span className="font-bold text-gray-700">
                      {Number(store.averageRating || 0).toFixed(1)}
                    </span>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedStore(store)}
                    className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    Rate Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3. Empty State */}
        {!isLoading && stores.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-lg">No stores found. Seed your database to see results.</p>
          </div>
        )}

        {/* 4. The Modal Trigger */}
        {selectedStore && (
          <RatingModal 
            storeId={selectedStore.id}
            storeName={selectedStore.name}
            onClose={() => setSelectedStore(null)}
            onSuccess={fetchStores} // Now correctly points to the re-fetch function
          />
        )}
      </div>
    </div>
  );
};