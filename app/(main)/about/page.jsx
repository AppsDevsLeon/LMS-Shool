'use client';
import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-[#f2f2f2] text-gray-800">
      {/* ===== Encabezado oscuro (centrado y máx. 90%) ===== */}
      <div className="bg-[#0A5364] text-white">
        <div className="mx-auto w-[90%] max-w-7xl py-14 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-2">
            UVEG y CoachBlockchain
          </h1>
          <h2 className="text-xl md:text-2xl font-light text-gray-200">
            Microcredenciales para el futuro digital
          </h2>
        </div>
      </div>

      {/* ===== Intro gris claro (90% centrado) ===== */}
      <div className="bg-[#d1d1d1] text-gray-900">
        <div className="mx-auto w-[90%] max-w-7xl py-10 px-4">
          <p className="text-lg md:text-xl font-medium mb-3">
            ¿Quieres impulsar tu carrera digital?
          </p>
          <p className="text-base md:text-lg leading-relaxed">
            En <strong>UVEG</strong>, en colaboración con <strong>CoachBlockchain</strong>, impulsamos
            un modelo educativo basado en <strong>microcredenciales verificables</strong>. Cada estudiante
            avanza a su propio ritmo y obtiene certificaciones oficiales registradas con
            tecnología que permite <strong>verificación pública</strong>, ofreciendo transparencia,
            trazabilidad y valor profesional nacional e internacional.
          </p>
        </div>
      </div>

      {/* ===== Contenido principal (90% centrado) ===== */}
      <div className="mx-auto w-[90%] max-w-7xl px-4 py-14 bg-white">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Columna 1 (texto largo) */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              La importancia de las microcredenciales
            </h3>
            <div className="space-y-5 text-gray-700 leading-relaxed">
              <p>
                Las microcredenciales son una evolución del aprendizaje formal. Acreditan
                <em> competencias específicas</em> en periodos cortos y con énfasis práctico. Su
                portabilidad facilita la empleabilidad, la actualización continua y la
                alineación con necesidades reales del sector productivo y de servicios.
              </p>
              <p>
                En el ecosistema <strong>UVEG–CoachBlockchain</strong>, cada credencial se emite con
                metadatos que describen <em>alcance, nivel, criterios de evaluación y evidencia de
                logro</em>. El resultado es un documento digital verificable que las personas pueden
                compartir en su CV, portafolios y redes profesionales.
              </p>
              <p>
                Para la <strong>universidad</strong>, este enfoque permite modularizar trayectorias
                formativas, reconocer aprendizajes previos y ofrecer rutas flexibles que conectan
                la educación continua con programas académicos. Para el <strong>estudiante</strong>,
                significa avanzar por objetivos claros, demostrar resultados de aprendizaje y
                acumular logros hacia metas mayores.
              </p>

              {/* Sub-secciones breves */}
              <div className="grid md:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="font-semibold text-gray-900">¿Por qué UVEG?</h4>
                  <p className="text-[15px]">
                    Institución con vocación de acceso abierto, cobertura nacional y estándares
                    académicos. Integra las microcredenciales en su modelo educativo para
                    fortalecer la pertinencia y la calidad.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">¿Por qué CoachBlockchain?</h4>
                  <p className="text-[15px]">
                    Especialistas en credenciales digitales: aseguramos verificación pública,
                    trazabilidad y protección contra fraudes, con experiencias sencillas para
                    estudiantes, docentes y empleadores.
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mt-2">Principios del modelo</h4>
                <ul className="list-disc list-inside text-[15px] space-y-1">
                  <li><strong>Pertinencia:</strong> competencias alineadas con la industria.</li>
                  <li><strong>Calidad:</strong> criterios y rúbricas claros, evaluación por evidencias.</li>
                  <li><strong>Portabilidad:</strong> credenciales compartibles y fáciles de validar.</li>
                  <li><strong>Acumulación:</strong> progresión por rutas formativas modulares.</li>
                  <li><strong>Transparencia:</strong> verificación pública del folio y la emisión.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mt-2">¿Cómo funcionan?</h4>
                <ol className="list-decimal list-inside text-[15px] space-y-1">
                  <li>Elige una ruta o microcredencial en el <em>Catálogo</em>.</li>
                  <li>Completa actividades y evidencia los resultados de aprendizaje.</li>
                  <li>Aprueba la evaluación con rúbrica y criterios establecidos.</li>
                  <li>Recibe tu credencial digital con metadatos verificables.</li>
                  <li>Compártela en LinkedIn, portafolio y postulaciones laborales.</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Columna lateral */}
          <aside className="bg-[#0A5364] text-white rounded-lg p-6 shadow-lg">
            <h4 className="text-xl font-semibold mb-3 text-[#F4A300]">
              Nuestra misión
            </h4>
            <p className="text-sm leading-relaxed text-gray-200 mb-4">
              Democratizar el acceso a la educación digital mediante microcredenciales
              verificables, accesibles y reconocidas por instituciones y empresas.
            </p>

            <h4 className="text-xl font-semibold mb-3 text-[#F4A300]">
              Visión
            </h4>
            <p className="text-sm leading-relaxed text-gray-200 mb-4">
              Ser el referente latinoamericano en formación flexible, integrando
              calidad académica, innovación tecnológica y colaboración con el sector
              productivo.
            </p>

            <h4 className="text-xl font-semibold mb-3 text-[#F4A300]">
              Valores
            </h4>
            <ul className="list-disc list-inside text-gray-200 text-sm space-y-1">
              <li>Transparencia</li>
              <li>Aprendizaje continuo</li>
              <li>Tecnología con propósito</li>
              <li>Colaboración global</li>
            </ul>

            <div className="mt-6 space-y-2 text-sm text-gray-200">
              <p><strong>Verificación:</strong> folio único y enlace público.</p>
              <p><strong>Usabilidad:</strong> descarga y compartir en un clic.</p>
              <p><strong>Compatibilidad:</strong> CV, portafolios y redes profesionales.</p>
            </div>
          </aside>
        </div>
      </div>

      {/* ===== Bloque final (90% centrado) ===== */}
      <div className="bg-[#0A5364] text-white">
        <div className="mx-auto w-[90%] max-w-7xl py-12 px-4 text-center">
          <h3 className="text-2xl font-bold mb-3 text-[#F4A300]">
            Educación formal, flexible y verificable
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            Las microcredenciales de <strong>UVEG</strong> y <strong>CoachBlockchain</strong> integran la
            innovación educativa con tecnología de verificación pública. Son el puente entre el
            aprendizaje por resultados, la empleabilidad y la actualización constante.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/catalog"
              className="bg-[#F4A300] hover:bg-[#d18b00] text-black font-semibold px-6 py-3 rounded-md transition"
            >
              Explorar microcredenciales
            </Link>
            <Link
              href="/microcredenciales"
              className="border border-white/70 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-md transition"
            >
              Conocer el modelo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
