import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { StoreListPage } from './pages/StoreListPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/stores" element={<StoreListPage />} />
          <Route path="/" element={<Navigate to="/login" />} />
          {/* We will add Admin and Owner routes next */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;