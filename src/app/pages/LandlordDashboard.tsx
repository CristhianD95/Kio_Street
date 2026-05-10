import { useNavigate } from 'react-router';
import { Building2, Users, TrendingUp, DollarSign, MapPin, Eye, Settings } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { User } from '../App';
import { MOCK_KIOSKS, ZONES } from '../data/kiosks';

interface LandlordDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function LandlordDashboard({ user, onLogout }: LandlordDashboardProps) {
  const navigate = useNavigate();

  const totalKiosks = MOCK_KIOSKS.length;
  const availableKiosks = MOCK_KIOSKS.filter(k => k.available).length;
  const occupancyRate = ((totalKiosks - availableKiosks) / totalKiosks) * 100;

  const reservations = JSON.parse(localStorage.getItem('mikiostreet_reservations') || '[]');
  const totalVendors = new Set(reservations.map((r: any) => r.userId)).size;
  const monthlyRevenue = reservations
    .filter((r: any) => r.status === 'active')
    .reduce((sum: number, r: any) => sum + r.price, 0);

  const zoneData = ZONES.map(zone => ({
    zone,
    total: MOCK_KIOSKS.filter(k => k.zone === zone).length,
    occupied: MOCK_KIOSKS.filter(k => k.zone === zone && !k.available).length
  }));

  const sizeData = [
    { name: 'Small', value: MOCK_KIOSKS.filter(k => k.size === 'small').length },
    { name: 'Medium', value: MOCK_KIOSKS.filter(k => k.size === 'medium').length },
    { name: 'Large', value: MOCK_KIOSKS.filter(k => k.size === 'large').length },
    { name: 'X-Large', value: MOCK_KIOSKS.filter(k => k.size === 'xlarge').length }
  ];

  const revenueData = [
    { month: 'Ene', revenue: 12000000 },
    { month: 'Feb', revenue: 15000000 },
    { month: 'Mar', revenue: 18000000 },
    { month: 'Abr', revenue: 22000000 },
    { month: 'May', revenue: monthlyRevenue }
  ];

  const COLORS = ['#A6192E', '#FDB813', '#10b981', '#ef4444'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <div className="bg-gradient-to-r from-[#A6192E] to-[#7A1423] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Panel de Administración</h1>
          <p className="text-red-100">Gestión de Espacios Públicos - {user.name}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Kioscos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{totalKiosks}</span>
                <Building2 className="h-8 w-8 text-[#A6192E]" />
              </div>
              <p className="text-sm text-gray-600 mt-2">{availableKiosks} disponibles</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Ocupación</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl font-bold">{occupancyRate.toFixed(0)}%</span>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <Progress value={occupancyRate} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Vendedores Activos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{totalVendors}</span>
                <Users className="h-8 w-8 text-[#A6192E]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Ingresos Mensuales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">${(monthlyRevenue / 1000000).toFixed(1)}M</span>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Ocupación por Zona</CardTitle>
              <CardDescription>Distribución de kioscos en Bogotá</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={zoneData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="zone" angle={-45} textAnchor="end" height={100} fontSize={12} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="total" fill="#cbd5e1" name="Total" />
                  <Bar dataKey="occupied" fill="#A6192E" name="Ocupados" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distribución por Tamaño</CardTitle>
              <CardDescription>Inventario de kioscos por categoría</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={sizeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {sizeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Tendencia de Ingresos</CardTitle>
                <CardDescription>Evolución mensual de ingresos</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${(Number(value) / 1000000).toFixed(1)}M`} />
                    <Line type="monotone" dataKey="revenue" stroke="#A6192E" strokeWidth={2} name="Ingresos" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Kioscos por Zona</CardTitle>
                <CardDescription>Vista rápida de disponibilidad</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {zoneData.map((zone) => (
                    <div key={zone.zone} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <MapPin className="h-5 w-5 text-[#A6192E]" />
                        <span className="text-sm font-semibold text-green-600">
                          {zone.occupied}/{zone.total}
                        </span>
                      </div>
                      <h4 className="font-semibold text-sm mb-1">{zone.zone}</h4>
                      <Progress value={(zone.occupied / zone.total) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/catalog')}>
                  <Eye className="h-4 w-4 mr-2" />
                  Ver Catálogo Público
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Building2 className="h-4 w-4 mr-2" />
                  Gestionar Kioscos
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Ver Vendedores
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Configuración
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Alertas del Sistema</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-semibold text-green-800">✓ Todo en orden</p>
                  <p className="text-xs text-green-600">Todos los pagos al día</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-semibold text-blue-800">ℹ Alta demanda</p>
                  <p className="text-xs text-[#A6192E]">Zona T con ocupación del 100%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#A6192E] to-[#7A1423] text-white">
              <CardHeader>
                <CardTitle className="text-lg">Impacto Social</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-red-100 text-sm">Vendedores Formalizados</p>
                    <p className="text-3xl font-bold">{totalVendors}</p>
                  </div>
                  <div>
                    <p className="text-red-100 text-sm">Empleos Generados</p>
                    <p className="text-3xl font-bold">{totalVendors * 2}</p>
                  </div>
                  <div>
                    <p className="text-red-100 text-sm">Recuperación Espacio Público</p>
                    <p className="text-3xl font-bold">{totalKiosks * 8}m²</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
