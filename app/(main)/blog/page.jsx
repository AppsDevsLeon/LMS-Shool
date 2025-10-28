'use client';
import React from 'react';
import { SectionTitle } from '@/components/section-title';

export default function BlogPage() {
  return (
    <section className="container py-10 space-y-6">
      <SectionTitle>Blog</SectionTitle>
      <p className="text-slate-700">Notas, guías y novedades sobre formación y microcredenciales.</p>
    </section>
  );
}
