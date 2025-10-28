'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import MICROS from '@/data/microcredenciales.json';
import AcreditacionesHero from '@/components/acreditaciones-hero';

// =====================
// COLORES DE MARCA
// =====================
const TURQUOISE = '#0A5364';
const GOLD = '#E7B958';

// =====================
// IMPORTA LA IMAGEN BASE DESDE /assets
// (ajusta la ruta/nombre real del archivo que tengas)
// =====================
import badgeDefault from '@/assets/LOGOCOACH.png';

// =====================
// LOGOS HERO (opcional)
// =====================
const logos = [
  // { src: '/logos/uveg.svg', alt: 'UVEG' },
  // { src: '/logos/coachblockchain.svg', alt: 'CoachBlockchain' },
];

// =====================
// TARJETA INDIVIDUAL
// =====================
function MicroCard({ item }) {
  // si luego quieres personalizar cada badge,
  // aquí podrías hacer un switch por item.id y cambiar la imagen
  const badgeImg = badgeDefault;

  return (
    <div className="h-full flex justify-center">
      <div
        className={`
          group relative flex w-[320px] flex-col
          rounded-[28px] px-6 pb-8 pt-7 text-center
          shadow-xl ring-1 ring-black/5
          transition-all duration-300 ease-out
          hover:-translate-y-1 hover:shadow-[0_30px_60px_-10px_rgba(0,0,0,0.6)]
          hover:ring-2 hover:ring-[${GOLD}]/60 hover:ring-offset-2 hover:ring-offset-[${TURQUOISE}]
          min-h-[400px]    /* 🔒 altura total consistente de la tarjeta */
        `}
        style={{
          backgroundColor: TURQUOISE,
        }}
      >
        {/* BLOQUE IMAGEN: altura fija */}
        <div
          className="
            relative mx-auto mb-6 h-28 w-28 shrink-0 overflow-hidden rounded-xl
            bg-white/5 ring-1 ring-white/20
          "
        >
          <Image
            src={badgeImg}
            alt={`Insignia ${item.title}`}
            fill
            className="object-contain p-2"
            sizes="112px"
            unoptimized
          />
        </div>

        {/* TÍTULO: reservamos altura para que todas queden alineadas */}
        <h3
          className="
            mb-3 text-xl font-extrabold leading-snug text-white
            md:text-[22px] md:leading-tight
            min-h-[3.5rem] flex items-center justify-center text-center
          "
        >
          {item.title}
        </h3>

        {/* DESCRIPCIÓN: altura fija también */}
        <p
          className="
            mx-auto mb-6 max-w-[34ch] text-sm leading-relaxed text-white/90
            min-h-[5.5rem] flex items-center text-center
          "
        >
          {item.desc}
        </p>

        {/* BOTÓN pegado abajo */}
        <div className="mt-auto flex justify-center">
          <Link
            href={item.slug}
            className={`
              inline-block rounded-full px-5 py-2.5 text-sm font-semibold text-black
              shadow-[0_10px_20px_rgba(0,0,0,0.5)]
              transition-colors duration-200
              focus:outline-none focus:ring-2 focus:ring-white/40
              hover:bg-white
            `}
            style={{
              backgroundColor: GOLD,
            }}
          >
            Conoce más
          </Link>
        </div>

        {/* Glow dorado hover */}
        <div
          className="
            pointer-events-none absolute inset-0 rounded-[28px]
            shadow-[0_0_40px_10px_rgba(231,185,88,0)]
            group-hover:shadow-[0_0_40px_10px_rgba(231,185,88,0.4)]
            transition-shadow duration-300 ease-out
          "
        />
      </div>
    </div>
  );
}

// =====================
// PÁGINA PRINCIPAL
// =====================
export default function MicrocredencialesPage() {
  return (
    <section className="relative bg-[#F6F8FB]">
      {/* HERO ARRIBA */}
      <AcreditacionesHero key="acreditaciones" logos={logos} />

      {/* CONTENEDOR SLIDER */}
      <div className="mx-auto w-[92%] max-w-7xl py-10 md:py-14">
        {/* HEADLINE */}
        <div className="mb-6 flex flex-col items-center gap-2 text-center md:mb-10">
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Microcredenciales destacadas
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Certificaciones breves con respaldo institucional y verificación pública.
          </p>
        </div>

        <div className="relative">
          {/* Flecha izquierda desktop */}
          <button
            className="
              micro-nav micro-prev
              absolute -left-3 top-1/2 z-20 hidden -translate-y-1/2
              rounded-full bg-white/90 p-2
              shadow ring-1 ring-slate-200 hover:bg-white
              md:flex
            "
            aria-label="Anterior"
          >
            <ChevronLeft className="h-5 w-5" style={{ color: TURQUOISE }} />
          </button>

          {/* Flecha derecha desktop */}
          <button
            className="
              micro-nav micro-next
              absolute -right-3 top-1/2 z-20 hidden -translate-y-1/2
              rounded-full bg-white/90 p-2
              shadow ring-1 ring-slate-200 hover:bg-white
              md:flex
            "
            aria-label="Siguiente"
          >
            <ChevronRight className="h-5 w-5" style={{ color: TURQUOISE }} />
          </button>

          {/* SWIPER / SLIDER */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation={{ prevEl: '.micro-prev', nextEl: '.micro-next' }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            spaceBetween={28}
            slidesPerView={1.1}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 }
            }}
            className="pb-10"
          >
            {MICROS.map((m) => (
              <SwiperSlide
                key={m.slug}
                className="h-auto flex items-stretch justify-center"
              >
                {/* Cada slide centra una tarjeta con altura fija */}
                <MicroCard item={m} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
