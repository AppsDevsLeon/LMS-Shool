'use client';
import React from 'react';
import { SectionTitle } from '@/components/section-title';

export default function CatalogPage() {
  return (
    <section className="container py-10 space-y-6">
      <SectionTitle>Catálogo</SectionTitle>
      <p className="text-slate-700">Explora todas las microcredenciales y cursos disponibles.</p>
    </section>
  );
}
