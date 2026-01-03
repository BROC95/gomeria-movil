
'use client';
import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-yellow-500 p-1.5 rounded-lg shadow-yellow-500/20 shadow-lg">
            <span className="font-black text-slate-900 text-lg italic tracking-tighter">GM</span>
          </div>
          <span className={`font-black text-xl tracking-tight uppercase ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Gomería <span className="text-yellow-500 italic">Móvil</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Inicio', 'Servicios', 'Ventajas'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`font-bold text-sm uppercase tracking-widest hover:text-yellow-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/80'}`}
            >
              {item}
            </a>
          ))}
          <a 
            href={`tel:${PHONE_NUMBER}`}
            className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-6 py-2.5 rounded-full font-black text-sm transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-yellow-500/20 flex items-center gap-2"
          >
            <Phone size={16} fill="currentColor" /> LLAMAR YA
          </a>
        </div>

        <button className="md:hidden text-yellow-500" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 p-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <a href="#inicio" onClick={() => setIsOpen(false)} className="text-white text-2xl font-black italic">INICIO</a>
          <a href="#servicios" onClick={() => setIsOpen(false)} className="text-white text-2xl font-black italic">SERVICIOS</a>
          <a href="#ventajas" onClick={() => setIsOpen(false)} className="text-white text-2xl font-black italic">VENTAJAS</a>
          <a href={`tel:${PHONE_NUMBER}`} className="bg-yellow-500 text-slate-900 p-4 rounded-2xl text-center font-black text-xl">LLAMAR AHORA</a>
        </div>
      )}
    </nav>
  );
}
