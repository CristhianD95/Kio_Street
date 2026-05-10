import { MapPin } from 'lucide-react';
import { Kiosk } from '../data/kiosks';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface MapViewProps {
  kiosks: Kiosk[];
  selectedKiosk?: string | null;
  onKioskClick?: (kioskId: string) => void;
}

export default function MapView({ kiosks, selectedKiosk, onKioskClick }: MapViewProps) {
  // Coordenadas de Bogotá (centro aproximado)
  const bogotaCenter = { lat: 4.6097, lng: -74.0817 };

  // Calcular bounds del mapa basado en los kioscos
  const bounds = {
    minLat: Math.min(...kiosks.map(k => k.coordinates.lat)),
    maxLat: Math.max(...kiosks.map(k => k.coordinates.lat)),
    minLng: Math.min(...kiosks.map(k => k.coordinates.lng)),
    maxLng: Math.max(...kiosks.map(k => k.coordinates.lng))
  };

  // Normalizar coordenadas a porcentajes del contenedor
  const normalizeCoords = (lat: number, lng: number) => {
    const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const y = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
    return { x, y };
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5 text-[#A6192E]" />
          <span>Mapa de Kioscos en Bogotá</span>
        </CardTitle>
        <p className="text-sm text-gray-600">
          Explora la ubicación de nuestros {kiosks.length} kioscos disponibles
        </p>
      </CardHeader>
      <CardContent>
        {/* Mapa visual */}
        <div className="relative w-full h-[500px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden border-2 border-gray-300">
          {/* Fondo del mapa (grid de calles) */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Marcadores de kioscos */}
          {kiosks.map((kiosk) => {
            const { x, y } = normalizeCoords(kiosk.coordinates.lat, kiosk.coordinates.lng);
            const isSelected = selectedKiosk === kiosk.id;
            const isAvailable = kiosk.available;

            return (
              <div
                key={kiosk.id}
                className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-all hover:scale-125 z-10"
                style={{
                  left: `${x}%`,
                  top: `${y}%`
                }}
                onClick={() => onKioskClick?.(kiosk.id)}
                title={kiosk.name}
              >
                {/* Pin del marcador */}
                <svg
                  width="40"
                  height="50"
                  viewBox="0 0 40 50"
                  className={`drop-shadow-lg ${isSelected ? 'scale-125' : ''}`}
                >
                  <path
                    d="M20 0C12.268 0 6 6.268 6 14c0 10.5 14 36 14 36s14-25.5 14-36c0-7.732-6.268-14-14-14z"
                    fill={isSelected ? '#FDB813' : isAvailable ? '#A6192E' : '#9CA3AF'}
                    stroke="white"
                    strokeWidth="2"
                  />
                  <circle
                    cx="20"
                    cy="14"
                    r="6"
                    fill="white"
                  />
                </svg>

                {/* Tooltip con información */}
                {isSelected && (
                  <div className="absolute left-1/2 bottom-full mb-2 transform -translate-x-1/2 w-48 bg-white rounded-lg shadow-xl p-3 border-2 border-[#A6192E] z-20">
                    <h4 className="font-bold text-sm mb-1">{kiosk.name}</h4>
                    <p className="text-xs text-gray-600 mb-1">{kiosk.zone}</p>
                    <p className="text-xs text-[#A6192E] font-bold">
                      ${(kiosk.price / 1000).toFixed(0)}K/mes
                    </p>
                    {!isAvailable && (
                      <span className="inline-block mt-1 text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">
                        No Disponible
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Leyenda */}
          <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
            <h4 className="font-bold text-xs mb-2">Leyenda</h4>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-[#A6192E]"></div>
                <span className="text-xs">Disponible</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-gray-400"></div>
                <span className="text-xs">Ocupado</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-[#FDB813]"></div>
                <span className="text-xs">Seleccionado</span>
              </div>
            </div>
          </div>

          {/* Etiqueta de zonas */}
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2 border max-w-xs">
            <h4 className="font-bold text-xs mb-1">Zonas Principales</h4>
            <div className="grid grid-cols-2 gap-1 text-xs">
              <div>• La Candelaria</div>
              <div>• Zona T</div>
              <div>• Usaquén</div>
              <div>• Chapinero</div>
              <div>• San Victorino</div>
              <div>• Carrera 7</div>
            </div>
          </div>
        </div>

        {/* Explicación de precios por zona */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-bold text-sm mb-2 flex items-center">
            <span className="mr-2">💡</span>
            Transparencia de Precios por Zona
          </h4>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="font-semibold text-[#A6192E] mb-1">Grupo A (Precios Accesibles)</p>
              <p className="text-xs text-gray-700">
                Venecia, 20 de Julio, Restrepo, La Candelaria, San Victorino
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Desde $10,000/día • Ideal para emprendedores
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#A6192E] mb-1">Grupo B (Zonas Premium)</p>
              <p className="text-xs text-gray-700">
                Chapinero, Usaquén, Zona T, Carrera 7
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Desde $12,000/día • Alto tráfico comercial
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
