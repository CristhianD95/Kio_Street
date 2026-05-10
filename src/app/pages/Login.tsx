import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { MapPin, Mail, Lock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { User } from '../App';

interface LoginProps {
  onLogin: (user: User) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const storedUsers = localStorage.getItem('mikiostreet_users');
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const user = users.find((u: User) => u.email === email);

    if (user) {
      onLogin(user);
      navigate(user.role === 'vendor' ? '/dashboard/vendor' : '/dashboard/landlord');
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        email,
        role: 'vendor',
        name: email.split('@')[0]
      };
      users.push(newUser);
      localStorage.setItem('mikiostreet_users', JSON.stringify(users));
      onLogin(newUser);
      navigate('/dashboard/vendor');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#A6192E] to-[#7A1423] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-10 w-10 text-[#A6192E]" />
              <span className="text-2xl font-bold text-gray-900">Mi<span className="text-[#A6192E]">Kio</span>Street</span>
            </div>
          </div>
          <CardTitle>Iniciar Sesión</CardTitle>
          <CardDescription>
            Ingresa tus credenciales para acceder a la plataforma
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@correo.com"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Ingresar
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600">¿No tienes cuenta? </span>
            <Link to="/register" className="text-[#A6192E] hover:underline font-semibold">
              Regístrate aquí
            </Link>
          </div>
          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">
              ← Volver al inicio
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
