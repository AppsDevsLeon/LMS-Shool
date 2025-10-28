'use client';

import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ContactoPage() {
  return (
    <section className="bg-white">
      {/* wrapper 90% viewport width */}
      <div className="mx-auto w-[90%] max-w-7xl px-4 py-12 md:py-16 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* =================== LADO IZQUIERDO =================== */}
          <div className="lg:col-span-6">
            {/* Eyebrow */}
            <p
              className="text-[0.7rem] sm:text-xs font-semibold tracking-[0.2em]"
              style={{ color: '#E7B958' }}
            >
              CONTACTO
            </p>

            {/* Título grande */}
            <h1
              className="mt-3 font-extrabold leading-tight text-slate-900
                         text-4xl sm:text-5xl lg:text-6xl"
            >
              Hablemos.
              <br />
              Estamos aquí para ayudarte.
            </h1>

            {/* Descripción */}
            <p className="mt-4 max-w-prose text-base sm:text-lg text-slate-600">
              Escríbenos, llámanos o visítanos. Respondemos el mismo día hábil.
              Nuestro equipo está listo para asesorarte en facturación,
              certificaciones y soluciones tecnológicas.
            </p>

            {/* CTA principal */}
            <div className="mt-8">
              <Link
                href="mailto:ventas_id@thefactoryhka.com.ve"
                className="group inline-flex w-full max-w-xl items-center justify-between rounded-2xl
                           px-5 py-4 text-white shadow-xl ring-2 transition
                           hover:shadow-2xl"
                style={{
                  backgroundColor: '#0A5364',
                  boxShadow:
                    '0 24px 48px -12px rgba(10,83,100,0.45), 0 4px 12px rgba(0,0,0,0.12)',
                  ringColor: '#E7B958',
                  borderColor: '#E7B958',
                }}
              >
                <span className="flex items-center gap-3 text-base sm:text-lg font-semibold">
                  <Mail className="h-5 w-5" />
                  <span>Enviar correo</span>
                </span>

                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                />
              </Link>

              {/* mini nota debajo del CTA */}
              <p className="mt-3 text-xs text-slate-500">
                ventas_id@thefactoryhka.com.ve
              </p>
            </div>
          </div>

          {/* =================== LADO DERECHO (Tarjeta “vidrio premium”) =================== */}
          <div className="lg:col-span-6">
            <div
              className="
                relative
                rounded-3xl border p-4 sm:p-5 lg:p-6
                bg-white/80 backdrop-blur
                shadow-[0_24px_60px_-12px_rgba(2,6,23,0.18)]
              "
              style={{
                borderColor: 'rgba(231,185,88,0.35)', // dorado suave
              }}
            >
              {/* halo dorado alrededor (como glow institucional) */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  boxShadow:
                    '0 0 40px rgba(231,185,88,0.18), 0 0 4px rgba(231,185,88,0.6) inset',
                }}
              />

              <div className="relative space-y-4">
                {/* Teléfono */}
                <div
                  className="flex items-start gap-4 rounded-2xl border p-4 sm:p-5"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.7)',
                    borderColor: 'rgba(10,83,100,0.08)',
                  }}
                >
                  <div
                    className="shrink-0 rounded-xl p-3 ring-1"
                    style={{
                      backgroundColor: 'rgba(10,83,100,0.07)',
                      color: '#0A5364',
                      ringColor: 'rgba(10,83,100,0.15)',
                      boxShadow:
                        '0 10px 24px -4px rgba(10,83,100,0.3), 0 2px 4px rgba(0,0,0,0.08)',
                    }}
                  >
                    <Phone className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 text-base">
                      Teléfono
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      +58 424-156 98 01
                    </p>
                  </div>
                </div>

                {/* Dirección */}
                <div
                  className="flex items-start gap-4 rounded-2xl border p-4 sm:p-5"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.7)',
                    borderColor: 'rgba(10,83,100,0.08)',
                  }}
                >
                  <div
                    className="shrink-0 rounded-xl p-3 ring-1"
                    style={{
                      backgroundColor: 'rgba(231,185,88,0.08)',
                      color: '#E7B958',
                      ringColor: 'rgba(231,185,88,0.3)',
                      boxShadow:
                        '0 10px 24px -4px rgba(231,185,88,0.4), 0 2px 4px rgba(0,0,0,0.08)',
                    }}
                  >
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 text-base">
                      Dirección
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      Edificio Siemens, Piso 2.
                      <br />
                      Av. Don Diego Cisneros,
                      <br />
                      Urb. Los Ruices,
                      <br />
                      Municipio Sucre, Estado Miranda.
                      <br />
                      ZP 1070.
                    </p>
                  </div>
                </div>

                {/* Correo */}
                <div
                  className="flex items-start gap-4 rounded-2xl border p-4 sm:p-5"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.7)',
                    borderColor: 'rgba(10,83,100,0.08)',
                  }}
                >
                  <div
                    className="shrink-0 rounded-xl p-3 ring-1"
                    style={{
                      backgroundColor: 'rgba(10,83,100,0.07)',
                      color: '#0A5364',
                      ringColor: 'rgba(10,83,100,0.15)',
                      boxShadow:
                        '0 10px 24px -4px rgba(10,83,100,0.3), 0 2px 4px rgba(0,0,0,0.08)',
                    }}
                  >
                    <Mail className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 text-base">
                      Correo
                    </h3>

                    <Link
                      href="mailto:ventas_id@thefactoryhka.com.ve"
                      className="text-sm sm:text-base font-medium leading-relaxed underline-offset-2 hover:underline break-all"
                      style={{ color: '#0A5364' }}
                    >
                      ventas_id@thefactoryhka.com.ve
                    </Link>
                  </div>
                </div>
              </div>

              {/* línea decorativa abajo tipo “tarjeta sellada” */}
              <div
                className="relative mt-6 h-[1px] w-full rounded-full"
                style={{
                  background:
                    'linear-gradient(to right, rgba(231,185,88,0) 0%, rgba(231,185,88,0.6) 50%, rgba(231,185,88,0) 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
