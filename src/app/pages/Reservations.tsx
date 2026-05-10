import { useNavigate } from 'react-router';
import { Calendar, MapPin, CreditCard, Trash2, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { User } from '../App';
import { MOCK_KIOSKS } from '../data/kiosks';
import { toast } from 'sonner';

interface ReservationsProps {
  user: User;
  onLogout: () => void;
}

export default function Reservations({ user, onLogout }: ReservationsProps) {
  const navigate = useNavigate();

  const reservations = JSON.parse(localStorage.getItem('mikiostreet_reservations') || '[]')
    .filter((r: any) => r.userId === user.id);

  const activeReservations = reservations.filter((r: any) => r.status === 'active');
  const completedReservations = reservations.filter((r: any) => r.status !== 'active');

  const handleCancelReservation = (reservationId: string) => {
    const allReservations = JSON.parse(localStorage.getItem('mikiostreet_reservations') || '[]');
    const updatedReservations = allReservations.map((r: any) =>
      r.id === reservationId ? { ...r, status: 'cancelled' } : r
    );
    localStorage.setItem('mikiostreet_reservations', JSON.stringify(updatedReservations));
    toast.success('Reserva cancelada exitosamente');
    window.location.reload();
  };

  const ReservationCard = ({ reservation, isActive }: { reservation: any; isActive: boolean }) => {
    const kiosk = MOCK_KIOSKS.find(k => k.id === reservation.kioskId);

    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {kiosk && (
              <img
                src={kiosk.images[0]}
                alt={reservation.kioskName}
                className="w-full md:w-32 h-32 object-cover rounded-lg"
              />
            )}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">{reservation.kioskName}</h3>
                  <p className="text-gray-600 flex items-center text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {reservation.zone}
                  </p>
                </div>
                <Badge className={isActive ? 'bg-green-500' : 'bg-gray-500'}>
                  {reservation.status === 'active' ? 'Activo' : 'Finalizado'}
                </Badge>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-sm text-gray-600">Fecha de inicio</p>
                  <p className="font-semibold flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(reservation.startDate).toLocaleDateString('es-CO', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Método de pago</p>
                  <p className="font-semibold flex items-center">
                    <CreditCard className="h-4 w-4 mr-2" />
                    {reservation.paymentMethod}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Precio mensual</p>
                  <p className="text-2xl font-bold text-[#A6192E]">
                    ${(reservation.price / 1000).toFixed(0)}K
                  </p>
                </div>
                {reservation.discount > 0 && (
                  <div>
                    <p className="text-sm text-gray-600">Descuento aplicado</p>
                    <p className="text-lg font-semibold text-green-600">
                      -{reservation.discount}%
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/kiosk/${reservation.kioskId}`)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Ver Detalles
                </Button>
                {isActive && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleCancelReservation(reservation.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Cancelar
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <div className="bg-gradient-to-r from-[#A6192E] to-[#7A1423] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Mis Reservas</h1>
          <p className="text-red-100">Gestiona tus kioscos activos e historial</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {reservations.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No tienes reservas</CardTitle>
              <CardDescription>Explora nuestro catálogo y comienza a formalizar tu negocio</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => navigate('/catalog')}>
                Explorar Catálogo
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {activeReservations.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Reservas Activas ({activeReservations.length})</h2>
                <div className="space-y-4">
                  {activeReservations.map((reservation: any) => (
                    <ReservationCard key={reservation.id} reservation={reservation} isActive={true} />
                  ))}
                </div>
              </div>
            )}

            {completedReservations.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Historial ({completedReservations.length})</h2>
                <div className="space-y-4">
                  {completedReservations.map((reservation: any) => (
                    <ReservationCard key={reservation.id} reservation={reservation} isActive={false} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
