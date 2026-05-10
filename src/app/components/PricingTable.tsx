import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ZONE_PRICING, ZONE_GROUPS } from '../data/kiosks';
import { Check } from 'lucide-react';

export default function PricingTable() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Grupo A - Precios Accesibles */}
      <Card className="border-2 border-green-500">
        <CardHeader className="bg-green-50">
          <CardTitle className="flex items-center justify-between">
            <span className="text-2xl">Grupo A - Precios Accesibles</span>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
              Más Económico
            </span>
          </CardTitle>
          <div className="mt-2">
            <p className="text-sm text-gray-700 font-semibold mb-2">Zonas incluidas:</p>
            <div className="flex flex-wrap gap-2">
              {ZONE_GROUPS.A.map((zone) => (
                <span key={zone} className="bg-white px-3 py-1 rounded-full text-xs border border-green-300 flex items-center gap-1">
                  <Check className="h-3 w-3 text-green-600" />
                  {zone}
                </span>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {Object.entries(ZONE_PRICING.A).map(([size, prices]) => (
              <div key={size} className="border-b pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-lg capitalize">
                    {size === 'xlarge' ? 'X-Large' : size}
                  </h4>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {size === 'small' ? '1.5m x 1.5m' :
                     size === 'medium' ? '2.0m x 1.25m' :
                     size === 'large' ? '1.5m x 2.0m' :
                     '2.0m x 2.0m'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-xs text-gray-600 mb-1">Precio Diario</p>
                    <p className="text-xl font-bold text-[#A6192E]">
                      {formatPrice(prices.daily)}
                    </p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-xs text-gray-600 mb-1">Precio Mensual</p>
                    <p className="text-xl font-bold text-[#A6192E]">
                      {formatPrice(prices.monthly)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Grupo B - Zonas Premium */}
      <Card className="border-2 border-blue-500">
        <CardHeader className="bg-blue-50">
          <CardTitle className="flex items-center justify-between">
            <span className="text-2xl">Grupo B - Zonas Premium</span>
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
              Alto Tráfico
            </span>
          </CardTitle>
          <div className="mt-2">
            <p className="text-sm text-gray-700 font-semibold mb-2">Zonas incluidas:</p>
            <div className="flex flex-wrap gap-2">
              {ZONE_GROUPS.B.map((zone) => (
                <span key={zone} className="bg-white px-3 py-1 rounded-full text-xs border border-blue-300 flex items-center gap-1">
                  <Check className="h-3 w-3 text-blue-600" />
                  {zone}
                </span>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {Object.entries(ZONE_PRICING.B).map(([size, prices]) => (
              <div key={size} className="border-b pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-lg capitalize">
                    {size === 'xlarge' ? 'X-Large' : size}
                  </h4>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {size === 'small' ? '1.5m x 1.5m' :
                     size === 'medium' ? '2.0m x 1.25m' :
                     size === 'large' ? '1.5m x 2.0m' :
                     '2.0m x 2.0m'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-yellow-50 p-3 rounded">
                    <p className="text-xs text-gray-600 mb-1">Precio Diario</p>
                    <p className="text-xl font-bold text-[#A6192E]">
                      {formatPrice(prices.daily)}
                    </p>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded">
                    <p className="text-xs text-gray-600 mb-1">Precio Mensual</p>
                    <p className="text-xl font-bold text-[#A6192E]">
                      {formatPrice(prices.monthly)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
