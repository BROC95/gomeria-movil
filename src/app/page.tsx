
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import { BENEFITS, WHATSAPP_LINK, PHONE_NUMBER } from '../constants';
import { CheckCircle, PhoneCall } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />

      {/* Why Us Section */}
      <section id="ventajas" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-yellow-500/20 rounded-full blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop" 
                alt="Reparación en ruta" 
                className="rounded-[3rem] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            <div className="space-y-10">
              <h2 className="text-5xl font-black italic uppercase leading-none tracking-tighter">
                ¿Por qué somos tu <br />
                <span className="text-yellow-500">mejor opción?</span>
              </h2>
              
              <div className="grid gap-6">
                {BENEFITS.map((benefit) => (
                  <div key={benefit.id} className="flex gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                    <div className="text-yellow-500 group-hover:scale-125 transition-transform duration-500">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1 uppercase tracking-tight">{benefit.title}</h4>
                      <p className="text-slate-400 font-medium">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-yellow-500 rounded-[4rem] p-12 md:p-24 text-center space-y-8 shadow-2xl shadow-yellow-500/40 relative overflow-hidden">
             <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <PhoneCall size={400} />
             </div>
             
             <h2 className="text-4xl md:text-7xl font-black text-slate-900 uppercase italic tracking-tighter leading-none relative z-10">
               No camines buscando auxilio, <br /> nosotros vamos a ti.
             </h2>
             <p className="text-xl md:text-2xl font-bold text-slate-800/80 max-w-2xl mx-auto relative z-10">
               Atención rápida para autos, camionetas, taxis y flotas empresariales. 24hs los 365 días del año.
             </p>
             
             <div className="flex flex-col md:flex-row justify-center gap-6 pt-6 relative z-10">
                <a href={WHATSAPP_LINK} className="bg-slate-900 text-white px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 transition-transform shadow-xl">
                  ENVIAR WHATSAPP
                </a>
                <a href={`tel:${PHONE_NUMBER}`} className="bg-white text-slate-900 px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 transition-transform shadow-xl border-b-8 border-slate-200">
                  LLAMAR DIRECTO
                </a>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
           <div className="flex items-center justify-center gap-2 mb-8">
            <div className="bg-slate-900 p-1.5 rounded-lg">
              <span className="font-black text-white text-lg italic tracking-tighter">GM</span>
            </div>
            <span className="font-black text-xl tracking-tight text-slate-900 uppercase italic">
              Gomería <span className="text-yellow-600">Móvil</span>
            </span>
          </div>
          <p className="text-slate-400 font-medium text-sm">© {new Date().getFullYear()} Gomería Móvil. Servicio de Auxilio Mecánico Express.</p>
        </div>
      </footer>
    </main>
  );
}
