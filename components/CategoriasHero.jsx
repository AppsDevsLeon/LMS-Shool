'use client';

import React from 'react';
import Link from 'next/link';
import {
  Layers,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';

export default function CategoriasHero({
  eyebrow = 'ÁREAS DE APRENDIZAJE',
  title = (
    <>
      Encuentra tu área
      <span className="block text-[#E7B958]">
        y empieza a especializarte
      </span>
    </>
  ),
  description = `Explora nuestras rutas de formación organizadas por categoría.
Desde Diseño y Marketing hasta Ciberseguridad, Finanzas, Logística,
Prevención de Riesgos, Educación y más.`,
}) {
  return (
    <section className="relative overflow-hidden">
      {/* fondo degradado con tinte institucional */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A53641A] via-white to-white" />

      <div className="relative mx-auto w-[92%] max-w-7xl py-12 md:py-16">
        <div className="max-w-3xl">
          {/* eyebrow */}
          <p className="text-sm font-semibold tracking-wider text-[#E7B958]">
            {eyebrow}
          </p>

          {/* título */}
          <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          {/* descripción */}
          <p className="mt-4 max-w-2xl text-slate-600 text-base">
            {description}
          </p>


        

          {/* bullets de valor para categorías */}
          <div className="mt-6 flex flex-wrap gap-4 text-slate-600 text-sm">
            <div className="inline-flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#0A5364]" />
              Más de 15 áreas profesionales
            </div>

            <div className="inline-flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#0A5364]" />
              Contenido validado y verificable
            </div>

            <div className="inline-flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-[#0A5364]" />
              Actualizado según demanda laboral
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
