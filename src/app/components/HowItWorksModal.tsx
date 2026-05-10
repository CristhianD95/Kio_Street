import { X, UserPlus, Search, CreditCard, Store, TrendingUp, CheckCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HowItWorksModal({ isOpen, onClose }: HowItWorksModalProps) {
  const steps = [
    {
      number: 1,
      icon: UserPlus,
      title: 'Regístrate en la Plataforma',
      description: 'Crea tu cuenta como vendedor ingresando tu información básica. Solo toma 2 minutos.',
      color: 'text-[#A6192E]',
      bg: 'bg-red-50'
    },
    {
      number: 2,
      icon: Search,
      title: 'Busca tu Kiosco Ideal',
      description: 'Explora nuestro catálogo de kioscos disponibles. Filtra por zona, tamaño y precio según tus necesidades.',
      color: 'text-[#FDB813]',
      bg: 'bg-yellow-50'
    },
    {
      number: 3,
      icon: Store,
      title: 'Reserva tu Espacio',
      description: 'Selecciona el kiosco que mejor se adapte a tu negocio. Ve detalles de ubicación, dimensiones y amenidades.',
      color: 'text-[#A6192E]',
      bg: 'bg-red-50'
    },
    {
      number: 4,
      icon: CreditCard,
      title: 'Elige tu Método de Pago',
      description: 'Paga con aliados Fintech como Bancolombia, Nequi, Daviplata y obtén descuentos exclusivos hasta del 25%.',
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      number: 5,
      icon: TrendingUp,
      title: 'Construye tu Historial Crediticio',
      description: 'Cada pago puntual mejora tu score crediticio, abriendo puertas a microcréditos y crecimiento de tu negocio.',
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      number: 6,
      icon: CheckCircle,
      title: '¡Empieza a Vender!',
      description: 'Recibe tu kiosco, instala tu negocio y comienza a generar ingresos formales en ubicaciones estratégicas de Bogotá.',
      color: 'text-[#FDB813]',
      bg: 'bg-yellow-50'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center mb-2">
            ¿Cómo Funciona Mi<span className="text-[#A6192E]">Kio</span>Street?
          </DialogTitle>
          <p className="text-center text-gray-600 mb-6">
            Sigue estos simples pasos para formalizar tu negocio
          </p>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-6 rounded-lg border-2 border-gray-100 hover:border-[#A6192E] transition-all hover:shadow-lg"
            >
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-full ${step.bg} flex items-center justify-center`}>
                  <step.icon className={`h-6 w-6 ${step.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#A6192E] text-white text-sm font-bold">
                      {step.number}
                    </span>
                    <h3 className="font-bold text-lg">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-gradient-to-r from-[#A6192E] to-[#7A1423] rounded-lg text-white">
          <h4 className="font-bold text-xl mb-2">Beneficios Adicionales</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-[#FDB813]" />
              <span>Formalización legal y tributaria</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-[#FDB813]" />
              <span>Acceso a microcréditos mediante historial crediticio</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-[#FDB813]" />
              <span>Ubicaciones estratégicas de alto tráfico</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-[#FDB813]" />
              <span>Acompañamiento institucional del Distrito</span>
            </li>
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
