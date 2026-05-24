import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, User } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-xl font-bold text-blue-600">StoreRater</Link>

        {user && (
          <div className="hidden md:flex gap-6 text-gray-600 font-medium">
            <Link to="/stores" className="hover:text-blue-600">All Stores</Link>
            {user.role === 'admin' && <Link to="/admin" className="hover:text-blue-600">Admin Panel</Link>}
            {user.role === 'store_owner' && <Link to="/owner-dashboard" className="hover:text-blue-600">My Store</Link>}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full">
          <Search size={16} className="text-slate-400" />
          <input placeholder="Search stores, users..." className="bg-transparent outline-none text-sm" />
        </div>

        {user ? (
          <>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-sm text-gray-500">Hi, <span className="font-semibold text-gray-800">{user.name}</span></div>
              <button onClick={handleLogout} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                <User size={16} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </>
        ) : (
          <Link to="/login" className="text-blue-600 font-medium">Login</Link>
        )}
      </div>
    </nav>
  );
};