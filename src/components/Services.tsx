
// import React from 'react';
import { SERVICES } from '../constants';

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-yellow-600 font-black tracking-widest text-sm uppercase mb-4">Lo que hacemos</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
              Taller móvil <br /> completo para ti
            </h3>
          </div>
          <p className="text-slate-500 font-medium max-w-sm">
            Equipados con herramientas de grado industrial para garantizar una reparación segura en cualquier lugar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((s) => (
            <div key={s.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 group border border-slate-100 flex flex-col items-center text-center">
              <div className="bg-slate-50 p-5 rounded-3xl mb-8 group-hover:bg-yellow-500/10 group-hover:scale-110 transition-all duration-500">
                {s.icon}
              </div>
              <h4 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">{s.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
