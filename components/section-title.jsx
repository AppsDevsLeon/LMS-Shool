'use client';
import React from 'react';

export function SectionTitle({ children }) {
  return (
    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
      {children}
    </h2>
  );
}
