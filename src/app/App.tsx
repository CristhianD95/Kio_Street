import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import VendorDashboard from './pages/VendorDashboard';
import LandlordDashboard from './pages/LandlordDashboard';
import Catalog from './pages/Catalog';
import KioskDetails from './pages/KioskDetails';
import Profile from './pages/Profile';
import Reservations from './pages/Reservations';
import Partners from './pages/Partners';

export interface User {
  id: string;
  email: string;
  role: 'vendor' | 'landlord';
  name: string;
  phone?: string;
  businessType?: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('mikiostreet_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('mikiostreet_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mikiostreet_user');
  };

  if (loading) {
    return (
      <div className="size-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#A6192E]"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing user={user} onLogout={logout} />} />
        <Route path="/login" element={user ? <Navigate to={user.role === 'vendor' ? '/dashboard/vendor' : '/dashboard/landlord'} /> : <Login onLogin={login} />} />
        <Route path="/register" element={user ? <Navigate to={user.role === 'vendor' ? '/dashboard/vendor' : '/dashboard/landlord'} /> : <Register onLogin={login} />} />
        <Route path="/catalog" element={<Catalog user={user} onLogout={logout} />} />
        <Route path="/kiosk/:id" element={<KioskDetails user={user} onLogout={logout} />} />
        <Route path="/partners" element={<Partners user={user} onLogout={logout} />} />
        <Route path="/reservations" element={user ? <Reservations user={user} onLogout={logout} /> : <Navigate to="/login" />} />
        <Route path="/profile" element={user ? <Profile user={user} onLogout={logout} /> : <Navigate to="/login" />} />
        <Route path="/dashboard/vendor" element={user?.role === 'vendor' ? <VendorDashboard user={user} onLogout={logout} /> : <Navigate to="/login" />} />
        <Route path="/dashboard/landlord" element={user?.role === 'landlord' ? <LandlordDashboard user={user} onLogout={logout} /> : <Navigate to="/login" />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
