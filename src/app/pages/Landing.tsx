import { useNavigate } from 'react-router';
import { MapPin, Store, TrendingUp, Shield, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PricingTable from '../components/PricingTable';
import { User } from '../App';
import { FINTECH_PARTNERS, MOCK_KIOSKS } from '../data/kiosks';

interface LandingProps {
  user: User | null;
  onLogout: () => void;
}

export default function Landing({ user, onLogout }: LandingProps) {
  const navigate = useNavigate();
  const featuredKiosks = MOCK_KIOSKS.filter(k => k.featured).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <section className="relative bg-gradient-to-br from-[#A6192E] to-[#7A1423] text-white py-20">
        {/* Imagen de fondo */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="/public/images/WhatsApp_Image_2026-05-09_at_5.42.21_PM.jpeg"
            alt="Kioscos en Bogotá"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Encuentra el mejor lugar para tu negocio en Bogotá
              </h1>
              <p className="text-xl mb-8 text-red-100">
                Plataforma digital que conecta vendedores informales con quioscos de alta calidad administrados por el Distrito.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-[#A6192E] hover:bg-gray-100" onClick={() => navigate('/catalog')}>
                  Ver Catálogo
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" className="bg-white text-[#A6192E] hover:bg-gray-100" onClick={() => navigate('/register')}>
                  Registrarse Gratis
                </Button>
              </div>
              <div className="mt-8 flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-[#C92A3E] border-2 border-white flex items-center justify-center text-sm font-semibold">
                      {i === 1 ? '👨' : i === 2 ? '👩' : i === 3 ? '🧑' : '👴'}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-semibold">+500 vendedores</p>
                  <p className="text-sm text-red-100">ya formalizados</p>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="/public/images/gcgg.jpeg"
                alt="Kiosco moderno en Bogotá"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Store, title: '180+ Kioscos', desc: 'En toda Bogotá' },
              { icon: MapPin, title: '9 Zonas', desc: 'Estratégicas' },
              { icon: TrendingUp, title: 'Hasta 25%', desc: 'De descuento' },
              { icon: Shield, title: '100% Seguro', desc: 'Avalado por el Distrito' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <stat.icon className="h-12 w-12 text-[#A6192E] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">{stat.title}</h3>
                <p className="text-gray-600">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">¿Cómo funciona?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Regístrate',
                desc: 'Crea tu cuenta como vendedor y completa tu perfil con información básica'
              },
              {
                step: '2',
                title: 'Busca y Reserva',
                desc: 'Explora kioscos disponibles en tu zona preferida y reserva el que más te convenga'
              },
              {
                step: '3',
                title: 'Paga y Empieza',
                desc: 'Usa métodos de pago digitales y accede a descuentos con nuestros aliados Fintech'
              }
            ].map((item, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Kioscos Destacados</h2>
          <p className="text-center text-gray-600 mb-12">Ubicaciones estratégicas con alta demanda</p>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredKiosks.map(kiosk => (
              <Card key={kiosk.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate(`/kiosk/${kiosk.id}`)}>
                <img src={kiosk.images[0]} alt={kiosk.name} className="w-full h-48 object-cover" />
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{kiosk.name}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {kiosk.zone}
                  </p>
                  <div className="flex items-baseline">
                    <span className="text-2xl font-bold text-[#A6192E]">
                      ${(kiosk.price / 1000).toFixed(0)}K
                    </span>
                    <span className="text-gray-500 text-sm ml-auto">/mes</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" onClick={() => navigate('/catalog')}>
              Ver Todos los Kioscos
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Precios Transparentes por Zona</h2>
          <p className="text-center text-gray-600 mb-12">
            Precios justos según la ubicación. Paga diario o mensual según tus necesidades.
          </p>
          <PricingTable />

          <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-bold text-lg mb-3 text-center">¿Por qué varían los precios?</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-[#A6192E] mb-2">Grupo A - Precios Accesibles</h4>
                <p className="text-gray-700">
                  Diseñado para emprendedores que inician su formalización. Zonas con excelente potencial comercial
                  y precios que facilitan el acceso a vendedores informales.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#A6192E] mb-2">Grupo B - Zonas Premium</h4>
                <p className="text-gray-700">
                  Ubicaciones estratégicas con alto tráfico peatonal y poder adquisitivo. Ideales para negocios
                  establecidos que buscan máxima visibilidad y clientela premium.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="partners" className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Aliados Financieros</h2>
          <p className="text-center text-gray-600 mb-12">Accede a descuentos de hasta 25% con pagos digitales</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {FINTECH_PARTNERS.map((partner, idx) => (
              <Card key={idx} className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-2">{partner.logo}</div>
                <h3 className="font-semibold text-sm mb-1">{partner.name}</h3>
                <p className="text-[#A6192E] text-xs font-semibold">-{partner.discount}%</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Beneficios</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              'Formalización legal y tributaria',
              'Acceso a microcréditos mediante historial crediticio',
              'Ubicaciones estratégicas de alto tráfico',
              'Kioscos equipados con servicios básicos',
              'Seguridad 24/7 y vigilancia',
              'Descuentos con aliados financieros',
              'Acompañamiento institucional',
              'Plataforma digital sin costos adicionales'
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#A6192E] to-[#7A1423] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para formalizar tu negocio?</h2>
          <p className="text-xl mb-8 text-red-100">
            Únete a cientos de vendedores que ya están construyendo su historial crediticio
          </p>
          <Button size="lg" className="bg-white text-[#A6192E] hover:bg-gray-100" onClick={() => navigate('/register')}>
            Comenzar Ahora
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
