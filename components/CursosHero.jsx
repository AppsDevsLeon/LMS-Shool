'use client';

import React from 'react';
import Link from 'next/link';
import {
  PlayCircle,
  Clock4,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

export default function CursosHero({
  eyebrow = 'CATÁLOGO DE CURSOS',
  title = (
    <>
      Aprende habilidades reales
      <span className="block text-[#E7B958]">
        con instructores expertos
      </span>
    </>
  ),
  description = `Formación práctica, directa y aplicable al trabajo.
Cursos cortos, clases claras, material descargable y constancia digital al finalizar.`,
}) {
  return (
    <section className="relative overflow-hidden">
      {/* fondo suave con tinte marca */}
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

          {/* botones */}
          <div className="mt-6 flex flex-wrap gap-3">
            {/* CTA principal */}
            <Link
              href="/categorias"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A5364] px-5 py-3 text-white transition hover:opacity-90 text-sm font-medium"
            >
              Ver todas las categorías
              <ArrowRight className="h-5 w-5" />
            </Link>

            {/* CTA secundaria */}
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-slate-800 transition hover:bg-slate-50 text-sm font-medium"
            >
              ¿Obtengo constancia?
            </Link>
          </div>

          {/* bullets de valor */}
          <div className="mt-6 flex flex-wrap gap-4 text-slate-600 text-sm">
            <div className="inline-flex items-center gap-2">
              <PlayCircle className="h-5 w-5 text-[#0A5364]" />
              Video clases paso a paso
            </div>
            <div className="inline-flex items-center gap-2">
              <Clock4 className="h-5 w-5 text-[#0A5364]" />
              Ritmo flexible, a tu horario
            </div>
            <div className="inline-flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-[#0A5364]" />
              Constancia digital incluida
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
