'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Award,
  GraduationCap,
  BadgeCheck,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';

/**
 * Solo se cambió lo AZUL por:
 * - Fondo: #0A5364
 * - Textos/accentos: #E7B958
 * Lo blanco se conserva igual.
 */
export default function AcreditacionesHero({
  eyebrow = 'MICROCREDENCIALES',
  title = (
    <>
      UVEG y CoachBlockchain certifican
      <span className="block text-[#E7B958]">tus microcredenciales</span>
    </>
  ),
  description = `Destaca en el mundo laboral con certificaciones reconocidas por los sectores productivos y de servicios.
Las microcredenciales se emiten con validación institucional y registro verificable.`,
  logos,
  showLogos = true,
}) {
  const fallbackLogos = [
    { src: '/logos/uveg.svg', alt: 'UVEG' },
    { src: '/logos/coachblockchain.svg', alt: 'CoachBlockchain' },
    { src: '/logos/aliado1.png', alt: 'Aliado 1' },
    { src: '/logos/aliado2.png', alt: 'Aliado 2' },
    { src: '/logos/aliado3.png', alt: 'Aliado 3' },
    { src: '/logos/aliado4.png', alt: 'Aliado 4' },
  ];

  const logoItems = Array.isArray(logos) && logos.length > 0 ? logos : fallbackLogos;

  return (
    <section className="relative overflow-hidden">
      {/* Fondo degradado: antes era azul claro; ahora un tinte del #0A5364 hacia blanco */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A53641A] via-white to-white" />

      {/* Bloque principal (blanco conservado) */}
      <div className="relative mx-auto w-[92%] max-w-7xl py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Izquierda */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wider text-[#E7B958]">
              {eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {title}
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl">{description}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              {/* Botón principal: era azul -> ahora #0A5364, texto blanco */}
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A5364] px-5 py-3 text-white hover:opacity-90 transition"
              >
                Explorar microcredenciales <ArrowRight className="h-5 w-5" />
              </Link>
              {/* Botón secundario: se mantiene blanco, solo acento en dorado */}
              <Link
                href="/acreditaciones"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-slate-800 hover:bg-slate-50 transition"
              >
                ¿Cómo funciona?
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-slate-600">
              <div className="inline-flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#0A5364]" /> Validación institucional
              </div>
              <div className="inline-flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-[#0A5364]" /> Verificable públicamente
              </div>
              <div className="inline-flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-[#0A5364]" /> Acumulables
              </div>
            </div>
          </div>

          {/* Derecha */}
          <div className="lg:col-span-5">
            {/* Card blanca conservada */}
            <div className="mx-auto w-full max-w-md rounded-3xl bg-white/70 p-6 shadow-[0_20px_60px_-20px_rgba(2,6,23,0.15)] ring-1 ring-slate-200">
              {/* Banda superior: antes gradiente azul -> ahora sólido #0A5364; texto/acento dorado */}
              <div className="rounded-2xl bg-[#0A5364] p-6 text-white shadow-lg">
                <div className="flex items-center justify-between">
                  <Award className="h-8 w-8 text-[#E7B958]" />
                  <Layers className="h-6 w-6 opacity-90 text-[#E7B958]" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">Insignia digital</h3>
                <p className="mt-1 text-sm text-[#E7B958]">
                  Certificado con metadatos verificables y evidencia de logros.
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0A5364]" />
                  Cumple criterios y resultados de aprendizaje definidos.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0A5364]" />
                  Registro verificable con hash y folio único.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0A5364]" />
                  Compartible en CV, LinkedIn y portafolios.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

   
    </section>
  );
}
