
// import React from 'react';
import { MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=2000&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          alt="Gomería Móvil Asistencia"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 px-4 py-2 rounded-full">
            <ShieldCheck size={18} className="text-yellow-500" />
            <span className="text-yellow-500 font-bold text-xs uppercase tracking-widest">Servicio Profesional Garantizado</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter uppercase italic">
            ¿Quedaste <br />
            <span className="text-yellow-500">Varado?</span>
          </h1>
          
          <p className="text-xl text-slate-300 max-w-lg leading-relaxed font-medium">
            No pierdas tiempo buscando grúas. Nuestra unidad móvil llega a tu ubicación para reparar o cambiar tus llantas al instante.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href={WHATSAPP_LINK}
              className="bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:-translate-y-1 shadow-2xl shadow-green-600/20 group"
            >
              <MessageCircle size={24} /> SOLICITAR POR WHATSAPP
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-700 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Customer" />
                </div>
              ))}
            </div>
            <p className="text-sm font-semibold">Más de 2,500 servicios exitosos este año</p>
          </div>
        </div>
      </div>
      
      {/* Visual Accent */}
      <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
    </section>
  );
}
