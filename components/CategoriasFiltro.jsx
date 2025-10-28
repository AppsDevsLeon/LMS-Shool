'use client';

import React from 'react';

export default function CategoriasFiltro({
  titulo = 'Explora por categoría',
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
  activeIndex = 0,
}) {
  return (
    <section className="relative w-full bg-transparent">
      <div className="mx-auto w-[92%] max-w-7xl py-8">
        {/* título arriba de los chips */}
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          {titulo}
        </h2>

        {/* chips scrollables */}
        <div className="flex flex-wrap gap-2 text-sm md:flex-nowrap md:overflow-x-auto md:scrollbar-none">
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`whitespace-nowrap rounded-full border px-4 py-2 leading-none
                text-[13px] font-medium
                ${
                  i === activeIndex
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
    </section>
  );
}
