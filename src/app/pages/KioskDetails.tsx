import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { MapPin, ArrowLeft, Check, Calendar, CreditCard, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { User } from '../App';
import { MOCK_KIOSKS, KIOSK_SIZES, FINTECH_PARTNERS, getZoneGroup, calculatePrice } from '../data/kiosks';
import { toast } from 'sonner';

interface KioskDetailsProps {
  user: User | null;
  onLogout: () => void;
}

export default function KioskDetails({ user, onLogout }: KioskDetailsProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const kiosk = MOCK_KIOSKS.find(k => k.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState('');

  if (!kiosk) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar user={user} onLogout={onLogout} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Kiosco no encontrado</h2>
          <Button onClick={() => navigate('/catalog')}>Volver al catálogo</Button>
        </div>
      </div>
    );
  }

  const handleReservation = () => {
    if (!user) {
      toast.error('Debes iniciar sesión para hacer una reserva');
      navigate('/login');
      return;
    }

    if (user.role !== 'vendor') {
      toast.error('Solo los vendedores pueden hacer reservas');
      return;
    }

    if (!kiosk.available) {
      toast.error('Este kiosco no está disponible');
      return;
    }

    const reservations = JSON.parse(localStorage.getItem('mikiostreet_reservations') || '[]');
    const newReservation = {
      id: Date.now().toString(),
      kioskId: kiosk.id,
      userId: user.id,
      kioskName: kiosk.name,
      zone: kiosk.zone,
      price: kiosk.price,
      paymentMethod: selectedPayment,
      discount: FINTECH_PARTNERS.find(p => p.name === selectedPayment)?.discount || 0,
      startDate: new Date().toISOString(),
      status: 'active'
    };

    reservations.push(newReservation);
    localStorage.setItem('mikiostreet_reservations', JSON.stringify(reservations));

    toast.success('¡Reserva realizada exitosamente!');
    navigate('/reservations');
  };

  const selectedPartner = FINTECH_PARTNERS.find(p => p.name === selectedPayment);
  const finalPrice = selectedPartner
    ? kiosk.price * (1 - selectedPartner.discount / 100)
    : kiosk.price;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" onClick={() => navigate('/catalog')} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al catálogo
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg mb-6">
              <img
                src={kiosk.images[selectedImage]}
                alt={kiosk.name}
                className="w-full h-96 object-cover"
              />
              <div className="p-4 flex gap-2 overflow-x-auto">
                {kiosk.images.map((image, idx) => (
                  <img
                    key={idx}
                    src={image}
                    alt={`${kiosk.name} ${idx + 1}`}
                    className={`h-20 w-20 object-cover rounded cursor-pointer border-2 ${
                      selectedImage === idx ? 'border-blue-600' : 'border-transparent'
                    }`}
                    onClick={() => setSelectedImage(idx)}
                  />
                ))}
              </div>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{kiosk.name}</CardTitle>
                    <p className="text-gray-600 flex items-center">
                      <MapPin className="h-5 w-5 mr-2" />
                      {kiosk.address}
                    </p>
                  </div>
                  {kiosk.available ? (
                    <Badge className="bg-green-500">Disponible</Badge>
                  ) : (
                    <Badge variant="destructive">No Disponible</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Descripción</h3>
                  <p className="text-gray-700">{kiosk.description}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">Especificaciones</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Tamaño</p>
                      <p className="font-semibold">{KIOSK_SIZES[kiosk.size].name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Dimensiones</p>
                      <p className="font-semibold">{kiosk.dimensions}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Zona</p>
                      <p className="font-semibold">{kiosk.zone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Ubicación</p>
                      <p className="font-semibold">{kiosk.location}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">Amenidades</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {kiosk.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Check className="h-5 w-5 text-green-500" />
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-red-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">Ubicación en el Mapa</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Coordenadas: {kiosk.coordinates.lat.toFixed(4)}, {kiosk.coordinates.lng.toFixed(4)}
                  </p>
                  <div className="bg-gray-200 h-48 rounded flex items-center justify-center">
                    <MapPin className="h-12 w-12 text-[#A6192E]" />
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <h3 className="font-semibold text-lg mb-3 flex items-center">
                    <Info className="h-5 w-5 mr-2 text-[#A6192E]" />
                    Transparencia de Precios
                  </h3>
                  <p className="text-sm text-gray-700 mb-3">
                    En Mi KioStreet, los precios varían según la zona para garantizar accesibilidad y reflejar el valor comercial de cada ubicación.
                  </p>
                  <div className="space-y-2">
                    <div className={`p-3 rounded ${getZoneGroup(kiosk.zone) === 'A' ? 'bg-green-100 border border-green-300' : 'bg-blue-100 border border-blue-300'}`}>
                      <p className="font-semibold text-sm mb-1">
                        {kiosk.zone} - Grupo {getZoneGroup(kiosk.zone)}
                      </p>
                      <p className="text-xs text-gray-700">
                        {getZoneGroup(kiosk.zone) === 'A'
                          ? 'Zona de Precios Accesibles: Ideal para emprendedores que inician su formalización.'
                          : 'Zona Premium: Alto tráfico comercial y excelente visibilidad para negocios establecidos.'}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-white rounded border">
                        <p className="font-semibold text-[#A6192E]">Precio Diario</p>
                        <p className="text-lg font-bold">${calculatePrice(kiosk.zone, kiosk.size, 'daily').toLocaleString()}</p>
                      </div>
                      <div className="p-2 bg-white rounded border">
                        <p className="font-semibold text-[#A6192E]">Precio Mensual</p>
                        <p className="text-lg font-bold">${calculatePrice(kiosk.zone, kiosk.size, 'monthly').toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Reservar Kiosco</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-baseline mb-2">
                    <span className="text-3xl font-bold text-[#A6192E]">
                      ${(kiosk.price / 1000).toFixed(0)}K
                    </span>
                    <span className="text-gray-500 ml-2 line-through">
                      ${(kiosk.originalPrice / 1000).toFixed(0)}K
                    </span>
                    <span className="text-gray-600 text-sm ml-auto">/mes</span>
                  </div>
                  {kiosk.discount && (
                    <Badge className="bg-green-500">Ahorra {kiosk.discount}%</Badge>
                  )}
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Método de Pago
                  </h4>
                  <div className="space-y-2">
                    {FINTECH_PARTNERS.slice(0, 6).map((partner) => (
                      <button
                        key={partner.name}
                        className={`w-full p-3 border rounded-lg text-left hover:bg-gray-50 transition-colors ${
                          selectedPayment === partner.name ? 'border-[#A6192E] bg-red-50' : ''
                        }`}
                        onClick={() => setSelectedPayment(partner.name)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{partner.logo}</span>
                            <div>
                              <p className="font-medium text-sm">{partner.name}</p>
                              <p className="text-xs text-green-600">-{partner.discount}% descuento</p>
                            </div>
                          </div>
                          {selectedPayment === partner.name && (
                            <Check className="h-5 w-5 text-[#A6192E]" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedPayment && (
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">Precio base:</span>
                      <span className="font-semibold">${kiosk.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-2 text-green-600">
                      <span>Descuento {selectedPartner?.name}:</span>
                      <span className="font-semibold">-${(kiosk.price * (selectedPartner?.discount || 0) / 100).toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                      <span className="font-bold">Total:</span>
                      <span className="font-bold text-xl text-[#A6192E]">
                        ${finalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}

                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleReservation}
                  disabled={!kiosk.available || !selectedPayment}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  {!kiosk.available ? 'No Disponible' : !selectedPayment ? 'Selecciona Método de Pago' : 'Reservar Ahora'}
                </Button>

                {!user && (
                  <p className="text-sm text-gray-600 text-center">
                    Debes <button onClick={() => navigate('/login')} className="text-[#A6192E] hover:underline">iniciar sesión</button> para reservar
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
