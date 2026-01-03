
import { 
  Wrench, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  Settings2, 
  RotateCcw, 
  Phone 
} from 'lucide-react';
import { ServiceItem, BenefitItem } from './types';

export const PHONE_NUMBER = "+542914712139"; // Example
export const WHATSAPP_LINK = `https://wa.me/542914712139?text=Hola!%20Necesito%20asistencia%20con%20mi%20vehículo`;

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Desmonte de Llantas',
    description: 'Equipamiento profesional para retirar neumáticos sin dañar tus rines, sin importar donde estés.',
    icon: <Wrench className="w-8 h-8 text-yellow-500" />
  },
  {
    id: '2',
    title: 'Vulcanizado',
    description: 'Reparaciones permanentes mediante calor para cortes o pinchazos laterales difíciles.',
    icon: <Settings2 className="w-8 h-8 text-yellow-500" />
  },
  {
    id: '3',
    title: 'Cambio de Llantas',
    description: 'Reemplazo rápido por neumáticos nuevos o de auxilio en tiempo récord.',
    icon: <RotateCcw className="w-8 h-8 text-yellow-500" />
  },
  {
    id: '4',
    title: 'Arreglo de Pinchazos',
    description: 'Solución inmediata para clavos y pinchaduras comunes para que sigas tu camino.',
    icon: <Truck className="w-8 h-8 text-yellow-500" />
  }
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'b1',
    title: 'Servicio a Domicilio',
    description: 'No gastes en grúas. Vamos a tu casa, oficina o punto exacto de la calle.',
    icon: <MapPin className="w-6 h-6" />
  },
  {
    id: 'b2',
    title: 'Atención 24/7',
    description: 'Estamos disponibles cuando nos necesites, incluso en horarios nocturnos.',
    icon: <Clock className="w-6 h-6" />
  },
  {
    id: 'b3',
    title: 'Taller Móvil Equipado',
    description: 'Contamos con toda la herramienta necesaria dentro de nuestra unidad adaptada.',
    icon: <ShieldCheck className="w-6 h-6" />
  },
  {
    id: 'b4',
    title: 'Precios Claros',
    description: 'Cotización inmediata por teléfono sin sorpresas ni costos ocultos.',
    icon: <Phone className="w-6 h-6" />
  }
];
