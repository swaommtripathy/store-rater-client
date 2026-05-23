import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-8">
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
        {user ? (
          <>
            <span className="text-sm text-gray-500">Hi, <span className="font-semibold text-gray-800">{user.name}</span></span>
            <button 
              onClick={handleLogout}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="text-blue-600 font-medium">Login</Link>
        )}
      </div>
    </nav>
  );
};