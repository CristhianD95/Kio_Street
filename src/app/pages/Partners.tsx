import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, TrendingUp, Shield, Percent } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { User } from '../App';
import { FINTECH_PARTNERS } from '../data/kiosks';

interface PartnersProps {
  user: User | null;
  onLogout: () => void;
}

export default function Partners({ user, onLogout }: PartnersProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <div className="bg-gradient-to-r from-[#A6192E] to-[#7A1423] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4 text-center">Aliados Financieros</h1>
          <p className="text-xl text-red-100 text-center max-w-3xl mx-auto">
            Accede a descuentos de hasta 25% con nuestros aliados Fintech y construye tu historial crediticio para acceder a microcréditos
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Estadísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6 text-center">
              <Percent className="h-12 w-12 text-green-600 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-green-900 mb-2">Hasta 25%</h3>
              <p className="text-gray-700">Descuento en pagos digitales</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-blue-900 mb-2">100%</h3>
              <p className="text-gray-700">Construcción de historial crediticio</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6 text-center">
              <Shield className="h-12 w-12 text-purple-600 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-purple-900 mb-2">10 Aliados</h3>
              <p className="text-gray-700">Entidades financieras verificadas</p>
            </CardContent>
          </Card>
        </div>

        {/* Aliados Fintech */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Entidades Fintech Aliadas</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Elige tu método de pago preferido al momento de reservar tu kiosco y accede automáticamente a descuentos exclusivos
          </p>

          <div className="grid md:grid-cols-5 gap-6">
            {FINTECH_PARTNERS.map((partner, idx) => (
              <Card
                key={idx}
                className="text-center hover:shadow-xl transition-all hover:scale-105 cursor-pointer border-2 hover:border-[#A6192E]"
              >
                <CardContent className="p-6">
                  <div className="text-6xl mb-3">{partner.logo}</div>
                  <h3 className="font-bold text-lg mb-2">{partner.name}</h3>
                  <div className="bg-green-100 text-green-800 font-bold py-2 px-3 rounded-full inline-block">
                    -{partner.discount}%
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Descuento aplicado</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Cómo Funciona */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">¿Cómo Funcionan los Descuentos?</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#A6192E] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  1
                </div>
                <h4 className="font-semibold mb-2">Elige tu Kiosco</h4>
                <p className="text-sm text-gray-600">
                  Selecciona el kiosco que mejor se adapte a tu negocio
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#A6192E] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  2
                </div>
                <h4 className="font-semibold mb-2">Selecciona Aliado</h4>
                <p className="text-sm text-gray-600">
                  Elige tu método de pago Fintech preferido
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#A6192E] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  3
                </div>
                <h4 className="font-semibold mb-2">Descuento Aplicado</h4>
                <p className="text-sm text-gray-600">
                  El descuento se aplica automáticamente en el checkout
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#A6192E] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  4
                </div>
                <h4 className="font-semibold mb-2">Construye Historial</h4>
                <p className="text-sm text-gray-600">
                  Cada pago mejora tu score crediticio
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Aliados Institucionales */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Alianza Público-Privada</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Mi KioStreet es una iniciativa respaldada por las principales entidades del Distrito y el sector privado
          </p>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { name: 'Alcaldía de Bogotá', logo: '🏛️', description: 'Gobierno Distrital' },
              { name: 'IPES', logo: '🏢', description: 'Economía Social' },
              { name: 'DADEP', logo: '🏗️', description: 'Espacio Público' },
              { name: 'Cámara de Comercio', logo: '💼', description: 'Sector Empresarial' },
              { name: 'FENALCO', logo: '🛒', description: 'Comercio' }
            ].map((partner, idx) => (
              <Card key={idx} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-5xl mb-3">{partner.logo}</div>
                  <h3 className="font-semibold text-sm mb-1">{partner.name}</h3>
                  <p className="text-xs text-gray-500">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Beneficios */}
        <Card className="bg-gradient-to-br from-[#A6192E] to-[#7A1423] text-white">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Beneficios de Pagar con Aliados Fintech</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Descuentos exclusivos de hasta 25%',
                'Construcción de historial crediticio verificado',
                'Acceso a microcréditos para crecimiento de negocio',
                'Pagos seguros y trazables',
                'Sin necesidad de cuenta bancaria tradicional',
                'Transacciones rápidas y sin complicaciones',
                'Soporte 24/7 de las plataformas Fintech',
                'Formalización financiera automática'
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-[#FDB813] flex-shrink-0 mt-0.5" />
                  <span className="text-red-50">{benefit}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
