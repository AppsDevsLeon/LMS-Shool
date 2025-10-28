'use client';

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import playImg from '@/assets/PLAY.png';
import pasaporte from '@/assets/PASAPORTE.png';
import blueUveg from '@/assets/LOGOBLUE.png'


/** Slide1: “Oferta formativa” (el que ya tenías) */
function OfertaFormativaSlideUno() {
  return (
    <section className="relative py-10 md:py-14 lg:py-16 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="order-1 lg:order-1 lg:col-span-6 flex justify-center">
            <Image
              src={playImg}
              alt="Oferta formativa UVEG - Microcredenciales"
              priority
              className="h-auto w-full max-w-[520px] object-contain select-none"
              sizes="(max-width: 1024px) 100vw, 520px"
            />
          </div>

          <div className="order-2 lg:order-2 lg:col-span-6 flex flex-col items-start text-left gap-4">
            <h1 className="font-heading font-extrabold leading-tight text-[28px] sm:text-[32px] md:text-[36px] text-slate-900">
              OFERTA FORMATIVA
            </h1>

            <h2 className="font-semibold tracking-tight text-[22px] sm:text-[24px] md:text-[28px] text-slate-800">
              Microcredenciales
            </h2>

            <div className="text-base sm:text-lg md:text-xl text-slate-700 space-y-2 max-w-[44rem]">
              <p>Certificación oficial.</p>
              <p>Duración corta y formato flexible.</p>
              <p>
                <span className="rounded px-2 py-0.5 bg-[#F4A300]/40 text-slate-900">
                  Formación online.
                </span>
              </p>
              <p>Educación formal y acumulativa.</p>
            </div>

            <div className="pt-1 flex items-center gap-3 flex-wrap">
              <Link
                href="/catalog"
                className={cn(buttonVariants({ variant: 'azul', size: 'sm' }))}
              >
                Explorar ahora
              </Link>
              <Link
                href="/register/student"
                className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}
              >
                ¡Inicia ya!
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-sm sm:text-base md:text-lg text-slate-700">
          <span className="font-semibold text-slate-900">Conéctate</span> a nuestra plataforma
          de formación, la que mejor se adapta a ti.
        </p>
      </div>
    </section>
  );
}

/** Slide 2: “Oferta formativa” (el que ya tenías) */
/** Slide 2: “Pasaporte del Conocimiento” */
function OfertaFormativaSlideDos() {
  return (
    <section className="relative py-10 md:py-14 lg:py-16 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* IMAGEN - 10% más pequeña */}
          <div className="order-1 lg:order-1 lg:col-span-6 flex justify-center">
            <Image
              src={pasaporte}
              alt="Pasaporte de microcredenciales UVEG"
              priority
              className="h-auto w-full max-w-[468px] object-contain select-none"
              /* antes: max-w-[520px] → 520 * 0.9 = 468 */
              sizes="(max-width: 504px) 100vw, 308px"
            />
          </div>

          {/* TEXTO */}
          <div className="order-2 lg:order-2 lg:col-span-6 flex flex-col items-start text-left gap-4">
            <h1 className="font-heading font-extrabold leading-tight text-[28px] sm:text-[32px] md:text-[36px] text-slate-900">
              PASAPORTE DEL CONOCIMIENTO
            </h1>

            <h2 className="font-semibold tracking-tight text-[22px] sm:text-[24px] md:text-[28px] text-slate-800">
              Microcredenciales UVEG
            </h2>

            <div className="text-base sm:text-lg md:text-xl text-slate-700 space-y-2 max-w-[44rem]">
              <p>Tu progreso queda sellado y reconocido.</p>
              <p>Credenciales verificables, acumulables y portables.</p>
              <p>
                <span className="rounded px-2 py-0.5 bg-[#F4A300]/40 text-slate-900">
                  100% en línea.
                </span>
              </p>
              <p>Construye tu perfil profesional con evidencias reales de dominio.</p>
            </div>

            <div className="pt-1 flex items-center gap-3 flex-wrap">
              <Link
                href="/catalog"
                className={cn(buttonVariants({ variant: "azul", size: "sm" }))}
              >
                Ver rutas de aprendizaje
              </Link>

              <Link
                href="/register/student"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Obtener mi pasaporte
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-sm sm:text-base md:text-lg text-slate-700">
          Tu pasaporte académico para demostrar <span className="font-semibold text-slate-900">lo que sabes hacer</span>,
          no sólo lo que estudiaste.
        </p>
      </div>
    </section>
  );
}


/** Slider de héroes */
export default function HeroSlider({ logos }) {
  const [index, setIndex] = useState(0);

  const slides = useMemo(
    () => [
      // Slide 1: Oferta formativa (tu hero original)
      <OfertaFormativaSlideUno key="oferta" />,

      // Slide 2: Acreditaciones + logos (componente que ya hicimos)
         // Slide 1: Oferta formativa (tu hero original)
      <OfertaFormativaSlideDos key="oferta" />,
  
    ],
    [logos]
  );

  const go = (dir) => {
    setIndex((i) => {
      const next = (i + dir + slides.length) % slides.length;
      return next;
    });
  };

  return (
    <div className="relative overflow-hidden">
      {/* Contenedor deslizante */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((S, i) => (
          <div key={i} className="w-full shrink-0">
            {S}
          </div>
        ))}
      </div>

      {/* Flechas */}
      <button
        aria-label="Anterior"
        onClick={() => go(-1)}
        className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#0A5364] shadow ring-1 ring-slate-200 hover:bg-white"
      >
        <ChevronLeft className="h-7 w-7" />
      </button>
      <button
        aria-label="Siguiente"
        onClick={() => go(1)}
        className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#0A5364] shadow ring-1 ring-slate-200 hover:bg-white"
      >
        <ChevronRight className="h-7 w-7" />
      </button>

      {/* Indicadores */}
      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={cn(
              'h-2 w-2 rounded-full cursor-pointer transition',
              i === index ? 'bg-[#0A5364]' : 'bg-slate-300'
            )}
          />
        ))}
      </div>
    </div>
  );
}
