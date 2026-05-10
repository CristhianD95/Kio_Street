import { useNavigate } from 'react-router';
import { Store, TrendingUp, Calendar, CreditCard, MapPin, ChevronRight, BarChart3 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { User } from '../App';
import { MOCK_KIOSKS } from '../data/kiosks';

interface VendorDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function VendorDashboard({ user, onLogout }: VendorDashboardProps) {
  const navigate = useNavigate();

  const reservations = JSON.parse(localStorage.getItem('mikiostreet_reservations') || '[]')
    .filter((r: any) => r.userId === user.id);

  const activeReservation = reservations.find((r: any) => r.status === 'active');
  const totalSpent = reservations.reduce((sum: number, r: any) => sum + r.price, 0);
  const creditScore = Math.min(100, 50 + (reservations.length * 10));

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <div className="bg-gradient-to-r from-[#A6192E] to-[#7A1423] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Bienvenido, {user.name}</h1>
          <p className="text-red-100">Panel de Vendedor</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Reservas Activas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{reservations.filter((r: any) => r.status === 'active').length}</span>
                <Calendar className="h-8 w-8 text-[#A6192E]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Invertido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">${(totalSpent / 1000000).toFixed(1)}M</span>
                <CreditCard className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Historial Crediticio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{creditScore}/100</span>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <Progress value={creditScore} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pagos al Día</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-green-600">✓</span>
                <BarChart3 className="h-8 w-8 text-orange-600" />
              </div>
              <p className="text-sm text-gray-600 mt-2">0 pagos pendientes</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {activeReservation ? (
              <Card>
                <CardHeader>
                  <CardTitle>Kiosco Actual</CardTitle>
                  <CardDescription>Tu espacio de venta activo</CardDescription>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const kiosk = MOCK_KIOSKS.find(k => k.id === activeReservation.kioskId);
                    if (!kiosk) return null;

                    return (
                      <div className="flex gap-4">
                        <img
                          src={kiosk.images[0]}
                          alt={kiosk.name}
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{activeReservation.kioskName}</h3>
                          <p className="text-gray-600 mb-2 flex items-center text-sm">
                            <MapPin className="h-4 w-4 mr-1" />
                            {activeReservation.zone}
                          </p>
                          <div className="flex items-baseline mb-4">
                            <span className="text-2xl font-bold text-[#A6192E]">
                              ${(activeReservation.price / 1000).toFixed(0)}K
                            </span>
                            <span className="text-gray-600 text-sm ml-2">/mes</span>
                          </div>
                          <Button onClick={() => navigate(`/kiosk/${activeReservation.kioskId}`)}>
                            Ver Detalles
                            <ChevronRight className="h-4 w-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>No tienes kioscos activos</CardTitle>
                  <CardDescription>Explora nuestro catálogo y encuentra el espacio perfecto para tu negocio</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => navigate('/catalog')}>
                    Explorar Catálogo
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Historial de Reservas</CardTitle>
              </CardHeader>
              <CardContent>
                {reservations.length > 0 ? (
                  <div className="space-y-3">
                    {reservations.slice(0, 5).map((reservation: any) => (
                      <div key={reservation.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold">{reservation.kioskName}</p>
                          <p className="text-sm text-gray-600">{reservation.zone}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(reservation.startDate).toLocaleDateString('es-CO')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#A6192E]">${(reservation.price / 1000).toFixed(0)}K</p>
                          <span className={`text-xs px-2 py-1 rounded ${
                            reservation.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {reservation.status === 'active' ? 'Activo' : 'Finalizado'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No tienes reservas aún</p>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Score Crediticio</CardTitle>
                <CardDescription>Mejora tu historial para acceder a microcréditos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-[#A6192E] mb-2">{creditScore}</div>
                  <p className="text-sm text-gray-600">de 100 puntos</p>
                </div>
                <Progress value={creditScore} className="mb-4" />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pagos a tiempo</span>
                    <span className="font-semibold text-green-600">100%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Meses activo</span>
                    <span className="font-semibold">{reservations.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estado</span>
                    <span className="font-semibold text-green-600">Excelente</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/catalog')}>
                  <Store className="h-4 w-4 mr-2" />
                  Buscar Kioscos
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/reservations')}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Mis Reservas
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Métodos de Pago
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#A6192E] to-[#7A1423] text-white">
              <CardHeader>
                <CardTitle className="text-lg">Microcréditos Disponibles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-100 text-sm mb-4">
                  Con tu score de {creditScore}, calificas para un crédito de hasta:
                </p>
                <div className="text-3xl font-bold mb-4">${(creditScore * 10000).toLocaleString()}</div>
                <Button variant="secondary" className="w-full">
                  Solicitar Crédito
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
