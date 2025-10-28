'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  PlayCircle,
  CheckCircle2,
  BookOpen,
  GraduationCap,
  Clock4,
  ArrowRight,
} from 'lucide-react';

/**
 * Hero de CURSOS
 * - Mismo branding (#0A5364 / #E7B958)
 * - Copy enfocado en cursos / clases / horas / certificados al terminar
 * - Abajo: chips de categorías (responsive scroll si hay overflow horizontal)
 */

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
  highlightImage = '/images/preview-curso.png', // pon una imagen teaser de curso / video
  categories = [
    'Todos',
    'Diseño Gráfico',
    'Programación',
    'Blockchain & Web3',
    'Marketing Digital',
    'Finanzas',
    'IA & Datos',
    'RR.HH.',
    'Seguridad Industrial',
  ],
}) {
  return (
    <section className="relative overflow-hidden">
      {/* fondo suave vertical con tinte marca */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A53641A] via-white to-white" />

      {/* CONTENIDO PRINCIPAL */}
      <div className="relative mx-auto w-[92%] max-w-7xl py-12 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* IZQUIERDA: texto / bullets / botones */}
          <div className="lg:col-span-7">
            {/* eyebrow */}
            <p className="text-sm font-semibold tracking-wider text-[#E7B958]">
              {eyebrow}
            </p>

            {/* título */}
            <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {title}
            </h1>

            {/* descripción */}
            <p className="mt-4 max-w-2xl text-slate-600">
              {description}
            </p>

            {/* botones */}
            <div className="mt-6 flex flex-wrap gap-3">
              {/* CTA principal */}
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A5364] px-5 py-3 text-white transition hover:opacity-90"
              >
                Ver todos los cursos
                <ArrowRight className="h-5 w-5" />
              </Link>

              {/* CTA secundario */}
              <Link
                href="/microcredenciales"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-slate-800 transition hover:bg-slate-50"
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

          {/* DERECHA: tarjeta resumen curso / preview */}
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-md rounded-3xl bg-white/70 p-6 shadow-[0_20px_60px_-20px_rgba(2,6,23,0.15)] ring-1 ring-slate-200">
              {/* header de la tarjeta */}
              <div className="rounded-2xl bg-[#0A5364] p-6 text-white shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-wide text-[#E7B958] font-semibold">
                      Curso destacado
                    </span>
                    <h3 className="mt-2 text-xl font-semibold leading-snug">
                      Fundamentos de IA aplicada
                    </h3>
                    <p className="mt-1 text-sm text-[#E7B958]">
                      Aprende a usar IA en tareas reales sin programar.
                    </p>
                  </div>

                  {/* mini badge horas */}
                  <div className="rounded-lg bg-white/10 px-3 py-2 text-right text-xs leading-tight text-[#E7B958] ring-1 ring-white/20">
                    <div className="font-bold text-white text-[11px]">
                      6 h
                    </div>
                    <div className="text-[10px]">de contenido</div>
                  </div>
                </div>

                {/* mini preview thumbnail */}
                <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-white/20 bg-black/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="relative w-full h-[140px] flex items-center justify-center">
                    {/* imagen del curso/video */}
                    <Image
                      src={highlightImage}
                      alt="Vista previa del curso"
                      fill
                      className="object-cover opacity-70"
                    />
                    {/* botón play flotante */}
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#0A5364] shadow-md ring-1 ring-white/50">
                        <PlayCircle className="h-6 w-6" />
                      </div>
                      <span className="mt-2 text-[11px] font-medium text-white/90">
                        Ver intro
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* lista de beneficios del curso */}
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0A5364]" />
                  Material descargable (PDF, plantillas, guías rápidas).
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0A5364]" />
                  Actividades prácticas con retro rápida.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0A5364]" />
                  Constancia con folio verificable al terminar.
                </li>
              </ul>

              {/* metadatos rápidos */}
              <div className="mt-5 grid grid-cols-3 gap-3 text-center text-[11px] text-slate-500">
                <div className="rounded-lg border border-slate-200 bg-white py-2">
                  <div className="text-[#0A5364] font-semibold text-sm leading-none">
                    Básico
                  </div>
                  <div className="mt-1 leading-none">Nivel</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white py-2">
                  <div className="text-[#0A5364] font-semibold text-sm leading-none">
                    Sin código
                  </div>
                  <div className="mt-1 leading-none">Requisitos</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white py-2">
                  <div className="text-[#0A5364] font-semibold text-sm leading-none">
                    PDF + Video
                  </div>
                  <div className="mt-1 leading-none">Formato</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORÍAS / TAGS */}
        <div className="mt-12">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Explora por categoría
          </h2>

          {/* chips horizontales tipo filtros */}
          <div className="flex flex-wrap gap-2 text-sm md:flex-nowrap md:overflow-x-auto md:scrollbar-none">
            {categories.map((cat, i) => (
              <button
                key={i}
                className={`whitespace-nowrap rounded-full border px-4 py-2 leading-none
                  text-[13px] font-medium
                  ${
                    i === 0
                      ? 'bg-[#0A5364] text-white border-[#0A5364]'
                      : 'bg-white text-[#0A5364] border-[#0A5364]'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* OPCIONAL: franja logos aliados / sellos / etc.
          Si quieres la misma franja de logos que en AcreditacionesHero,
          la puedes copiar abajo de esto exactamente igual.
      */}
    </section>
  );
}
