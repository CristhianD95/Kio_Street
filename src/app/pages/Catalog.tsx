import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MapPin, Search, SlidersHorizontal, X, Map, Grid3x3 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MapView from '../components/MapView';
import { User } from '../App';
import { MOCK_KIOSKS, ZONES, KIOSK_SIZES, KioskSize } from '../data/kiosks';

interface CatalogProps {
  user: User | null;
  onLogout: () => void;
}

export default function Catalog({ user, onLogout }: CatalogProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'discount'>('discount');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [selectedMapKiosk, setSelectedMapKiosk] = useState<string | null>(null);

  let filteredKiosks = MOCK_KIOSKS.filter(kiosk => {
    const matchesSearch = kiosk.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         kiosk.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         kiosk.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = selectedZone === 'all' || kiosk.zone === selectedZone;
    const matchesSize = selectedSize === 'all' || kiosk.size === selectedSize;
    const matchesAvailability = !showAvailableOnly || kiosk.available;

    return matchesSearch && matchesZone && matchesSize && matchesAvailability;
  });

  filteredKiosks = filteredKiosks.sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'discount') return (b.discount || 0) - (a.discount || 0);
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <div className="bg-gradient-to-r from-[#A6192E] to-[#7A1423] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Catálogo de Kioscos</h1>
          <p className="text-red-100 text-lg">Encuentra el espacio perfecto para tu negocio en Bogotá</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Buscar por nombre, zona o dirección..."
                className="pl-10 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              className="md:hidden bg-white"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </div>

          <div className={`${showFilters ? 'block' : 'hidden'} md:block mt-4 p-4 bg-white rounded-lg border`}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Zona</label>
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas las zonas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las zonas</SelectItem>
                    {ZONES.map(zone => (
                      <SelectItem key={zone} value={zone}>{zone}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Tamaño</label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos los tamaños" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los tamaños</SelectItem>
                    {Object.entries(KIOSK_SIZES).map(([key, value]) => (
                      <SelectItem key={key} value={key}>{value.name} ({value.dimensions})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Ordenar por</label>
                <Select value={sortBy} onValueChange={(value) => setSortBy(value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="discount">Mayor descuento</SelectItem>
                    <SelectItem value="price-low">Precio: Menor a Mayor</SelectItem>
                    <SelectItem value="price-high">Precio: Mayor a Menor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button
                  variant={showAvailableOnly ? "default" : "outline"}
                  className="w-full"
                  onClick={() => setShowAvailableOnly(!showAvailableOnly)}
                >
                  {showAvailableOnly ? 'Solo disponibles' : 'Ver todos'}
                </Button>
              </div>
            </div>

            {(selectedZone !== 'all' || selectedSize !== 'all' || showAvailableOnly) && (
              <div className="flex flex-wrap gap-2 mt-4">
                {selectedZone !== 'all' && (
                  <Badge variant="secondary">
                    Zona: {selectedZone}
                    <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setSelectedZone('all')} />
                  </Badge>
                )}
                {selectedSize !== 'all' && (
                  <Badge variant="secondary">
                    Tamaño: {KIOSK_SIZES[selectedSize as KioskSize].name}
                    <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setSelectedSize('all')} />
                  </Badge>
                )}
                {showAvailableOnly && (
                  <Badge variant="secondary">
                    Solo disponibles
                    <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setShowAvailableOnly(false)} />
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="text-gray-600">
            {filteredKiosks.length} kiosco{filteredKiosks.length !== 1 ? 's' : ''} encontrado{filteredKiosks.length !== 1 ? 's' : ''}
          </div>

          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'grid' | 'map')}>
            <TabsList>
              <TabsTrigger value="grid" className="flex items-center space-x-2">
                <Grid3x3 className="h-4 w-4" />
                <span>Cuadrícula</span>
              </TabsTrigger>
              <TabsTrigger value="map" className="flex items-center space-x-2">
                <Map className="h-4 w-4" />
                <span>Mapa</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {viewMode === 'map' ? (
          <MapView
            kiosks={filteredKiosks}
            selectedKiosk={selectedMapKiosk}
            onKioskClick={(id) => {
              setSelectedMapKiosk(id);
              navigate(`/kiosk/${id}`);
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredKiosks.map(kiosk => (
            <Card
              key={kiosk.id}
              className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => navigate(`/kiosk/${kiosk.id}`)}
            >
              <div className="relative">
                <img src={kiosk.images[0]} alt={kiosk.name} className="w-full h-48 object-cover" />
                {!kiosk.available && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    No Disponible
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-2">{kiosk.name}</h3>
                <p className="text-gray-600 text-sm mb-2 flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {kiosk.zone}
                </p>
                <p className="text-gray-500 text-xs mb-3">{kiosk.address}</p>

                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline">{KIOSK_SIZES[kiosk.size].name}</Badge>
                  <span className="text-xs text-gray-500">{kiosk.dimensions}</span>
                </div>

                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-[#A6192E]">
                    ${(kiosk.price / 1000).toFixed(0)}K
                  </span>
                  <span className="text-gray-500 text-sm ml-auto">/mes</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {kiosk.amenities.slice(0, 3).map((amenity, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {amenity}
                    </span>
                  ))}
                  {kiosk.amenities.length > 3 && (
                    <span className="text-xs text-gray-500">+{kiosk.amenities.length - 3} más</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        )}

        {filteredKiosks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No se encontraron kioscos con los filtros seleccionados</p>
            <Button onClick={() => {
              setSelectedZone('all');
              setSelectedSize('all');
              setShowAvailableOnly(false);
              setSearchTerm('');
            }}>
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
