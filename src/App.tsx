
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  ChevronRight, 
  ArrowUpRight, 
  Star,
  CheckCircle2,
  Menu,
  X,
  // Fix: Added missing Truck icon import
  Truck
} from 'lucide-react';
import { SERVICES, BENEFITS, WHATSAPP_LINK, PHONE_NUMBER } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col text-slate-900 overflow-x-hidden">
      {/* --- Navigation --- */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-500 p-2 rounded-lg">
              <span className="font-black text-white text-xl tracking-tighter">GM</span>
            </div>
            <span className={`font-extrabold text-xl tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              GOMERÍA <span className="text-yellow-500 italic">MÓVIL</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className={`font-medium hover:text-yellow-500 transition-colors ${scrolled ? 'text-slate-600' : 'text-white'}`}>Inicio</a>
            <a href="#servicios" className={`font-medium hover:text-yellow-500 transition-colors ${scrolled ? 'text-slate-600' : 'text-white'}`}>Servicios</a>
            <a href="#porque-nosotros" className={`font-medium hover:text-yellow-500 transition-colors ${scrolled ? 'text-slate-600' : 'text-white'}`}>Ventajas</a>
            <a href={`tel:${PHONE_NUMBER}`} className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold px-5 py-2 rounded-full flex items-center gap-2 transition-transform active:scale-95 shadow-lg">
              <Phone size={18} /> LLAMAR YA
            </a>
          </div>

          <button 
            className="md:hidden text-white bg-slate-900/50 p-2 rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="text-white" /> : <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center gap-6 md:hidden border-t animate-in fade-in slide-in-from-top">
            <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold">Inicio</a>
            <a href="#servicios" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold">Servicios</a>
            <a href="#porque-nosotros" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold">Ventajas</a>
            <a href={WHATSAPP_LINK} className="flex items-center gap-2 text-green-600 font-bold text-lg border-2 border-green-600 px-6 py-2 rounded-full">
              <MessageCircle /> WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-slate-900">
          <img 
            src="https://images.unsplash.com/photo-1486006396113-ad73c4c3ccbb?auto=format&fit=crop&q=80&w=2000" 
            alt="Herramientas mecánicas" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-white grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 px-3 py-1 rounded-full text-yellow-500 font-semibold text-sm">
              <span className="animate-pulse bg-yellow-500 w-2 h-2 rounded-full"></span>
              SERVICIO DISPONIBLE AHORA
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
              ¿Llantas bajas? <br />
              <span className="text-yellow-500">Vamos donde estés.</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed font-light">
              Gomería Móvil profesional las 24hs. Reparamos tu vehículo en casa, el trabajo o en plena calle. Rápido, seguro y sin grúas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href={WHATSAPP_LINK} 
                className="group bg-green-600 hover:bg-green-700 text-white px-8 py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 shadow-xl shadow-green-900/20"
              >
                <MessageCircle size={24} />
                SOLICITAR ASISTENCIA
                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href={`tel:${PHONE_NUMBER}`} 
                className="bg-white hover:bg-slate-100 text-slate-900 px-8 py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all border border-slate-200"
              >
                <Phone size={24} className="text-slate-400" />
                LLAMAR AHORA
              </a>
            </div>
            
            <div className="flex items-center gap-6 pt-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i+10}/100/100`} alt="Cliente" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-sm text-slate-400 font-medium">+500 conductores asistidos este mes</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative group">
               <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-slate-400 font-mono text-sm uppercase">Próximo Turno Disponible</span>
                    <span className="text-green-500 font-bold text-sm bg-green-500/10 px-2 py-1 rounded">EN 15 MIN</span>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                       <div className="bg-yellow-500/20 p-2 rounded-lg"><Truck className="text-yellow-500" /></div>
                       <div>
                         <h4 className="font-bold text-white">Taller Móvil Preparado</h4>
                         <p className="text-slate-400 text-sm">Contamos con desarmadora y compresores de última generación.</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="bg-yellow-500/20 p-2 rounded-lg"><CheckCircle2 className="text-yellow-500" /></div>
                       <div>
                         <h4 className="font-bold text-white">Todas las Marcas</h4>
                         <p className="text-slate-400 text-sm">Atendemos particulares, taxis, furgones y flotas de empresa.</p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Curve */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] text-gray-50 fill-current">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113,-1.11,1200,0.47V0Z"></path>
          </svg>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="servicios" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-yellow-500 font-bold tracking-widest text-sm uppercase">Nuestros Servicios</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight italic">Soluciones integrales sobre ruedas</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Equipamos nuestro vehículo con tecnología de punta para ofrecerte la misma calidad que un taller tradicional, pero en el lugar que tú elijas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col items-center text-center">
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300 bg-slate-50 p-4 rounded-2xl group-hover:bg-yellow-500/10">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-4 text-slate-800">{service.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm mb-6 flex-grow">{service.description}</p>
                <a href={WHATSAPP_LINK} className="flex items-center gap-1 text-yellow-600 font-bold text-sm group-hover:gap-2 transition-all">
                  CONSULTAR <ChevronRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Why Choose Us --- */}
      <section id="porque-nosotros" className="py-24 bg-slate-900 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -ml-48 -mb-48"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
                ¿Por qué los conductores nos <span className="text-yellow-500">eligen siempre</span>?
              </h2>
              <p className="text-slate-400 text-lg">
                Sabemos que un neumático pinchado puede arruinarte el día, comprometer una entrega importante o dejarte varado con tu familia. Nuestra prioridad es tu tranquilidad.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {BENEFITS.map((benefit) => (
                  <div key={benefit.id} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-slate-800">
                    <div className="flex-shrink-0 w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center text-slate-900 shadow-lg shadow-yellow-500/20">
                      {benefit.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-white mb-1">{benefit.title}</h5>
                      <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                 <img 
                    src="https://images.unsplash.com/photo-1635773054018-22c3664326e0?auto=format&fit=crop&q=80&w=1200" 
                    alt="Neumático nuevo" 
                    className="w-full aspect-[4/3] object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                 <div className="absolute bottom-0 left-0 p-8">
                    <div className="bg-yellow-500 text-slate-900 px-6 py-4 rounded-2xl shadow-xl inline-block max-w-[300px]">
                      <p className="font-bold text-lg mb-1 leading-tight italic">"Llegaron en 20 minutos y me salvaron el viaje. Servicio excelente."</p>
                      <span className="text-sm font-medium opacity-75">— Juan M., Repartidor</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA / Contact --- */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-[3rem] p-8 md:p-16 text-center text-slate-900 shadow-2xl shadow-yellow-500/20 relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 max-w-4xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none italic uppercase">
                ¿Necesitas ayuda ahora mismo?
              </h2>
              <p className="text-xl md:text-2xl font-medium opacity-90 max-w-2xl mx-auto">
                No esperes más bajo el sol o la lluvia. Haz clic abajo y estaremos en camino para asistirte.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <a 
                  href={WHATSAPP_LINK} 
                  className="bg-slate-900 text-white px-10 py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-xl"
                >
                  <MessageCircle size={28} className="text-green-500" />
                  MENSAJE POR WHATSAPP
                </a>
                <a 
                  href={`tel:${PHONE_NUMBER}`} 
                  className="bg-white text-slate-900 px-10 py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-xl border-b-4 border-slate-200"
                >
                  <Phone size={28} className="text-yellow-600" />
                  LLAMADA DIRECTA
                </a>
              </div>
              
              <p className="text-sm font-bold opacity-60 uppercase tracking-widest">
                Disponibilidad inmediata para toda la zona metropolitana
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-yellow-500 p-2 rounded-lg">
                <span className="font-black text-white text-xl tracking-tighter">GM</span>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 uppercase italic">
                Gomería <span className="text-yellow-500">Móvil</span>
              </span>
            </div>
            
            <div className="flex gap-8 text-slate-500 font-medium text-sm">
              <a href="#" className="hover:text-yellow-600 transition-colors">Términos</a>
              <a href="#" className="hover:text-yellow-600 transition-colors">Privacidad</a>
              <a href="#" className="hover:text-yellow-600 transition-colors">Zonas de Cobertura</a>
            </div>
            
            <p className="text-slate-400 text-xs">
              &copy; {new Date().getFullYear()} Gomería Móvil. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* --- Floating WhatsApp Button for Mobile --- */}
      <a 
        href={WHATSAPP_LINK}
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl md:hidden animate-bounce"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
};

export default App;