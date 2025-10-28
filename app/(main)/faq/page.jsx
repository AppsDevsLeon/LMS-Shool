'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

// Contenido
const faqs = [
  { q: '¿Qué es una microcredencial?', a: 'Una microcredencial es una certificación breve y enfocada en competencias específicas. Acredita resultados de aprendizaje concretos y puede integrarse en trayectorias formativas mayores.' },
  { q: '¿Las microcredenciales emitidas por UVEG y CoachBlockchain son oficiales?', a: 'Sí. Las microcredenciales se emiten con validación institucional y con respaldo tecnológico que permite su verificación pública, lo cual refuerza su validez ante empleadores y entidades externas.' },
  { q: '¿El avance es flexible y a mi propio ritmo?', a: 'Correcto. Las rutas están diseñadas para cursarse de manera asincrónica, con evaluaciones por resultados de aprendizaje, de modo que cada estudiante pueda avanzar conforme a su disponibilidad.' },
  { q: '¿Cómo se realiza la verificación de autenticidad?', a: 'Cada emisión incorpora un registro verificable. De este modo, el receptor de la credencial puede validar su autenticidad sin intermediarios, lo que garantiza transparencia y confianza.' },
  { q: '¿Qué costo tiene y qué modalidades de pago existen?', a: 'Se ofrecen alternativas gratuitas y de pago por módulo o por ruta formativa completa. Le invitamos a consultar el catálogo vigente para conocer precios, becas y promociones.' },
  { q: '¿Recibiré un certificado al finalizar?', a: 'Al acreditar los resultados de aprendizaje definidos para cada microcredencial, se emite un certificado digital verificable. Este documento incluye los datos esenciales para su validación.' },
  { q: '¿Dónde puedo resolver dudas adicionales o requerir soporte?', a: 'Puede escribirnos desde la sección “Contáctanos” o al correo de soporte institucional. Procuramos responder el mismo día hábil.' },
];

// Ítem del acordeón (max-height + opacity)
function FaqItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow transition">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left"
        aria-expanded={open}
        aria-controls={q}
      >
        <span className="text-[15px] sm:text-base font-medium text-slate-800">{q}</span>
        <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div
        id={q}
        className={`overflow-hidden transition-all duration-300 ease-out px-4 ${open ? 'max-h-[500px] opacity-100 pb-4' : 'max-h-0 opacity-0 pb-0'}`}
      >
        <p className="text-sm text-slate-600 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FaqPage() {
  return (
    <section className="bg-[#F6F8FB]">
      <div className="mx-auto w-[92%] max-w-6xl py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col items-center gap-4 mb-10">
          {/* Antes: text-indigo-700 */}
          <div className="flex items-center gap-3 text-[#0A5364]">
            <HelpCircle className="h-7 w-7" aria-hidden="true" />
            <span className="uppercase tracking-wider text-sm font-semibold">Preguntas Frecuentes</span>
          </div>
          {/* Antes: text-indigo-900 */}
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0A5364] text-center">
            UVEG y CoachBlockchain — Información general
          </h1>
          <p className="text-slate-600 text-center max-w-2xl">
            Respuestas a las consultas más habituales sobre nuestro modelo de microcredenciales, su verificación y la experiencia formativa.
          </p>
          {/* Antes: bg-indigo-200 */}
          <div className="h-px w-24 bg-[#E7B958] mt-2" />
        </div>

        {/* 👇 Todas inician comprimidas (no pasamos defaultOpen) */}
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((item, i) => (
            <FaqItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
