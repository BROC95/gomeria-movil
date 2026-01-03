
import React from 'react';
import '../index.css'; // Assuming global styles are here

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <title>Gomería Móvil | Auxilio en Ruta 24hs</title>
        <meta name="description" content="Servicio de gomería móvil a domicilio. Vamos donde estés para reparar tus llantas de forma rápida y profesional." />
      </head>
      <body className="bg-slate-50 antialiased font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
