'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  Building2,
  GraduationCap,
  BookOpen,
  Lock,
  LineChart,
  Globe2,
  Cpu,
  PlayCircle,
} from 'lucide-react';





export default function AcreditacionesPage() {
  const logos = [];

  return (
    <main className="bg-white text-slate-900">
      {/* ====== ¿QUÉ ES? + VIDEO ====== */}
     
      <section className="mx-auto w-[92%] max-w-7xl py-12 md:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
  
            <h2 className="text-2xl md:text-3xl font-bold">
              ¿Qué son las microcredenciales UVEG?
            </h2>
            <p className="mt-3 text-slate-700">
              Son certificaciones breves, enfocadas en competencias específicas y
              alineadas con resultados de aprendizaje. Se pueden cursar y acreditar
              de forma flexible y acumulativa para construir trayectorias formativas.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-600">
                  Emitidas con validación institucional y metadatos que describen
                  alcance, nivel, criterios y evidencia.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-600">
                  Verificables públicamente para asegurar autenticidad y trazabilidad.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* Antes: from-sky-100 to-indigo-100 */}
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#0A536420] to-[#0A536410]">
              <button className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[#0A5364] shadow-lg ring-1 ring-slate-200 transition hover:scale-105">
                <PlayCircle className="h-8 w-8" />
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500">Video explicativo (próximamente).</p>
          </div>
        </div>
      </section>

      {/* ====== TARJETAS / EJEMPLOS ====== */}
      {/* Antes: fondo azul oscuro -> ahora turquesa */}
      <section className="bg-gradient-to-b from-[#0A5364] to-[#0A5364] text-white">
        <div className="mx-auto w-[92%] max-w-7xl py-12 md:py-16">
          <h3 className="text-2xl font-bold">
            La microcredencial ideal para fortalecer tu talento
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              { t: 'Economía digital', d: 'Fundamentos, datos, métricas y negocio.' },
              { t: 'Lógica para IA', d: 'Bases de programación y pensamiento computacional.' },
              { t: 'Ingeniería de prompts', d: 'Técnicas aplicadas a modelos de lenguaje.' },
              { t: 'Calidad de datos', d: 'Gobernanza, evaluación y ética.' },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur"
              >
                <h4 className="font-semibold">{c.t}</h4>
                {/* Antes: text-sky-100 */}
                <p className="mt-1 text-sm text-[#E7B958]">{c.d}</p>
                <Link
                  href="/catalog"
                  className="mt-3 inline-block text-sm text-[#E7B958] hover:opacity-90"
                >
                  Ver detalle →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== RESPALDO / PILARES ====== */}
      <section className="mx-auto w-[92%] max-w-7xl py-12 md:py-16">
        <h3 className="text-2xl font-bold">
          Certifícate con el respaldo de UVEG y CoachBlockchain
        </h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: BookOpen, t: 'Resultados de aprendizaje', d: 'Criterios claros y evidencia de logro.' },
            { Icon: Lock, t: 'Seguridad y verificación', d: 'Emisión con folio y hash verificable.' },
            { Icon: LineChart, t: 'Reconocimiento laboral', d: 'Competencias alineadas con la industria.' },
            { Icon: Globe2, t: 'Portabilidad', d: 'Compartible en CV, LinkedIn y portafolios.' },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              {/* Antes: text-sky-600 */}
              <Icon className="h-6 w-6 text-[#0A5364]" />
              <h4 className="mt-3 font-semibold">{t}</h4>
              <p className="mt-1 text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ====== CTA ====== */}
      {/* Antes: from-sky-600 to-indigo-700 */}
      <section className="py-12 md:py-16">
        <div className="mx-auto w-[92%] max-w-6xl rounded-3xl bg-gradient-to-r from-[#0A5364] to-[#0A5364] p-8 text-center text-white shadow-lg">
          <h3 className="text-2xl font-bold">¿Estás listo?</h3>
          {/* Antes: text-sky-100 */}
          <p className="mt-1 text-[#E7B958]">
            Regístrate y acelera tu impacto profesional con microcredenciales verificables.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              href="/register"
              className="rounded-full bg-white px-5 py-3 font-semibold text-[#0A5364] hover:bg-slate-50"
            >
              Registrarme
            </Link>
            <Link
              href="/catalog"
              className="rounded-full border border-white/60 px-5 py-3 font-semibold text-white hover:bg-white/10"
            >
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* ====== BENEFICIOS (segmentos) ====== */}
      {/* Antes: gradiente azul oscuro */}
      <section className="bg-gradient-to-b from-[#0A5364] to-[#0A5364] text-white">
        <div className="mx-auto w-[92%] max-w-7xl py-12 md:py-16">
          <h3 className="text-2xl font-bold">
            Beneficios para usuarios, empleadores e instituciones
          </h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-white/10 p-5 ring-1 ring-white/15">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" /> <span className="font-semibold">Usuarios</span>
              </div>
              {/* Antes: text-sky-100 */}
              <p className="mt-2 text-sm text-[#E7B958]">
                Ruta flexible, reconocimiento visible y trazabilidad de logros.
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-5 ring-1 ring-white/15">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5" /> <span className="font-semibold">Empleadores</span>
              </div>
              <p className="mt-2 text-sm text-[#E7B958]">
                Validación ágil de competencias y reducción de riesgo en contratación.
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-5 ring-1 ring-white/15">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" /> <span className="font-semibold">Educación superior</span>
              </div>
              <p className="mt-2 text-sm text-[#E7B958]">
                Alineación con estándares y portabilidad académica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====== PROCESO DE EVALUACIÓN ====== */}
      <section className="mx-auto w-[92%] max-w-7xl py-12 md:py-16">
        <h3 className="text-2xl font-bold">¿Cómo se realiza el proceso de evaluación?</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'Nivel básico', d: 'Diagnóstico y evidencias iniciales.' },
            { t: 'Nivel intermedio', d: 'Resolución de casos y productos.' },
            { t: 'Nivel avanzado', d: 'Proyecto integrador con rúbrica.' },
            { t: 'Emisión', d: 'Validación y certificado verificable.' },
          ].map((s) => (
            <div key={s.t} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              {/* Antes: text-sky-600 */}
              <Cpu className="h-6 w-6 text-[#0A5364]" />
              <h4 className="mt-3 font-semibold">{s.t}</h4>
              <p className="mt-1 text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Cada nivel establece criterios y evidencias de logro. La emisión incluye folio, fecha,
          alcance y un enlace de verificación pública.
        </p>
      </section>
    </main>
  );
}
