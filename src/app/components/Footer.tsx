import { Mail, Phone, Facebook, Twitter, Instagram, Linkedin, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import KioskIcon from './KioskIcon';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <KioskIcon className="h-8 w-8 text-[#FDB813]" />
              <span className="text-xl font-bold text-white">Mi<span className="text-[#FDB813]">Kio</span>Street</span>
            </div>
            <p className="text-sm">
              Conectando vendedores informales con espacios públicos de calidad en Bogotá.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-[#FDB813] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-[#FDB813] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-[#FDB813] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-[#FDB813] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Plataforma</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/catalog" className="hover:text-[#FDB813] transition-colors">Catálogo de Kioscos</Link></li>
              <li><Link to="/register" className="hover:text-[#FDB813] transition-colors">Registrarse</Link></li>
              <li><Link to="/" className="hover:text-[#FDB813] transition-colors">Cómo Funciona</Link></li>
              <li><Link to="/partners" className="hover:text-[#FDB813] transition-colors">Aliados Financieros</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Alianza Público-Privada</h3>
            <ul className="space-y-2 text-sm">
              <li>Alcaldía de Bogotá</li>
              <li>IPES</li>
              <li>DADEP</li>
              <li>Cámara de Comercio</li>
              <li>FENALCO</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contacto@mikiostreet.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+57 1 234 5678</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Bogotá, Colombia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; 2026 Mi KioStreet. Todos los derechos reservados. | Alianza Público-Privada para la Inclusión Social</p>
        </div>
      </div>
    </footer>
  );
}
