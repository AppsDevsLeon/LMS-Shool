// app/categories/page.js
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { SectionTitle } from "@/components/section-title";
import categories from "@/data/categories.json";

import {
  Palette,
  Layout,
  Megaphone,
  Users,
  Search,
  Coins,
  Briefcase,
  Code,
  Cloud,
  BarChart3,
  Wallet,
  ShieldCheck,
  ClipboardList,
  BadgeCheck,
  HardHat,
  Utensils,
  Truck,
  Award,
  HeartPulse,
  GraduationCap,
  Video,
  Scale,
  Ship,
  Cpu,
  BrainCircuit

} from "lucide-react";

// -------------------- Helpers --------------------
import CategoriasHero from '@/components/CategoriasHero';

export const metadata = {
  title: "Categorías | ByTechCode",
  description: "Explora categorías de cursos."
};


// Mapa nombre->icono según "icon" en categories.json
const ICONS = {
  Palette,
  Layout,
  Megaphone,
  Users,
  Search,
  Coins,
  Briefcase,
  Code,
  Cloud,
  BarChart3,
  Wallet,
  ShieldCheck,
  ClipboardList,
  BadgeCheck,
  HardHat,
  Utensils,
  Truck,
  Award,
  HeartPulse,
  GraduationCap,
  Video,
  Scale,
  Ship,
  Cpu,
  BrainCircuit
};

export default function CategoriesPage() {
  return (
    <>
    <CategoriasHero/>
 
    <section className="container space-y-6 py-8 md:py-12 lg:py-24">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium hover:opacity-80 flex items-center gap-1"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Inicio
        </Link>

        <SectionTitle>Categorías</SectionTitle>
        <div className="w-[72px]" aria-hidden />
      </div>

      {/* SOLO categorías (icono + título). Sin cursos, sin conteo. */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {categories.map((cat) => {
          const Icon = ICONS[cat.icon] || Layout;
          return (
            <Link
              key={cat.id}
              href={cat.slug || `/categories/${cat.id}`}
              className="group rounded-2xl border bg-card hover:bg-accent/30 transition-colors p-5 flex items-center gap-3"
            >
              <div className="rounded-xl border p-2">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold leading-tight">{cat.title}</h3>
            </Link>
          );
        })}
      </div>
    </section>
       </>
  );
}
