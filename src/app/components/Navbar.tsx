import { Link, useNavigate } from 'react-router';
import { Menu, X, User, LogOut, Home, Grid3x3, Calendar, HelpCircle, Users } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { User as UserType } from '../App';
import KioskIcon from './KioskIcon';
import HowItWorksModal from './HowItWorksModal';

interface NavbarProps {
  user: UserType | null;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <KioskIcon className="h-8 w-8 text-[#A6192E]" />
            <span className="text-xl font-bold text-gray-900">Mi<span className="text-[#A6192E]">Kio</span>Street</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/catalog" className="text-gray-700 hover:text-[#A6192E] transition-colors">
              Catálogo
            </Link>
            {user && (
              <Link to="/reservations" className="text-gray-700 hover:text-[#A6192E] transition-colors">
                Mis Reservas
              </Link>
            )}
            <button
              onClick={() => setHowItWorksOpen(true)}
              className="text-gray-700 hover:text-[#A6192E] transition-colors"
            >
              Cómo Funciona
            </button>
            <Link to="/partners" className="text-gray-700 hover:text-[#A6192E] transition-colors">
              Aliados
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => navigate(user.role === 'vendor' ? '/dashboard/vendor' : '/dashboard/landlord')}
                >
                  <User className="h-4 w-4 mr-2" />
                  {user.name}
                </Button>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Salir
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate('/login')}>
                  Ingresar
                </Button>
                <Button onClick={() => navigate('/register')}>
                  Registrarse
                </Button>
              </>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/catalog"
              className="flex items-center space-x-2 text-gray-700 hover:text-[#A6192E] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Grid3x3 className="h-5 w-5" />
              <span>Catálogo</span>
            </Link>
            {user && (
              <Link
                to="/reservations"
                className="flex items-center space-x-2 text-gray-700 hover:text-[#A6192E] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Calendar className="h-5 w-5" />
                <span>Mis Reservas</span>
              </Link>
            )}
            <button
              className="flex items-center space-x-2 text-gray-700 hover:text-[#A6192E] py-2 w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                setHowItWorksOpen(true);
              }}
            >
              <HelpCircle className="h-5 w-5" />
              <span>Cómo Funciona</span>
            </button>
            <Link
              to="/partners"
              className="flex items-center space-x-2 text-gray-700 hover:text-[#A6192E] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Users className="h-5 w-5" />
              <span>Aliados</span>
            </Link>
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-700 hover:text-[#A6192E] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="h-5 w-5" />
              <span>Inicio</span>
            </Link>

            <div className="pt-4 border-t border-gray-200">
              {user ? (
                <>
                  <Button
                    variant="ghost"
                    className="w-full justify-start mb-2"
                    onClick={() => {
                      navigate(user.role === 'vendor' ? '/dashboard/vendor' : '/dashboard/landlord');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <User className="h-4 w-4 mr-2" />
                    {user.name}
                  </Button>
                  <Button variant="outline" className="w-full" onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Salir
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    className="w-full mb-2"
                    onClick={() => {
                      navigate('/login');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Ingresar
                  </Button>
                  <Button
                    className="w-full"
                    onClick={() => {
                      navigate('/register');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Registrarse
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <HowItWorksModal isOpen={howItWorksOpen} onClose={() => setHowItWorksOpen(false)} />
    </nav>
  );
}
