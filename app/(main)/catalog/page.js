// app/catalog/page.js
import { SectionTitle } from "@/components/section-title";
import { ArrowLeftIcon, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/formatPrice";
// ❗️Solo JSON (sin Mongo)
import extra from "@/data/courses.extra.json";

// -------------------- Helpers --------------------
import CursosHero from '@/components/CursosHero';
// slug para ids/urls estables
const slugify = (s = "") =>
  s
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "sin-titulo";

const cleanDate = (iso) => (iso ? iso.replace(/\D/g, "") : "");

// Arregla rutas locales (si no empiezan con "/") y escapa espacios
const fixLocalPath = (p) => {
  if (!p) return "/images/placeholder.png";
  let out = p.startsWith("/") ? p : `/${p}`;
  return out.replace(/ /g, "%20");
};

// Acepta: URL externa, ruta absoluta o nombre de archivo local
const buildSrc = (thumb) => {
  if (!thumb) return "/images/placeholder.png";
  if (thumb.startsWith("http")) return thumb;
  if (thumb.startsWith("/")) return fixLocalPath(thumb);
  return fixLocalPath(thumb);
};

// Prepara cada curso del JSON: id/slug/thumbnail sólidos
const prepareJsonCourse = (c, idx) => {
  const title = c?.title || c?.name || "curso";
  const base = slugify(title);
  const stamp = cleanDate(c?.createdOn) || String(idx);

  const id = c?.id ?? `json-${base}-${stamp}`;
  const slug = c?.slug ?? `/courses/${id}`;

  const thumbnail =
    buildSrc(c?.thumbnail || c?.imageUrl || c?.coverUrl || "/images/placeholder.png");

  const modulesCount =
    c?.modulesCount ?? (Array.isArray(c?.modules) ? c.modules.length : 0);

  return { ...c, id, slug, thumbnail, modulesCount };
};

// Garantiza claves únicas para React aun con ids repetidos
const uniquifyKeys = (arr) => {
  const seen = new Map();
  return arr.map((c, i) => {
    const base = c.id ?? `json-${i}`;
    const n = (seen.get(base) || 0) + 1;
    seen.set(base, n);
    const _key = n === 1 ? base : `${base}--dup${n}`;
    return { ...c, _key };
  });
};

// -------------------- Componente embebido --------------------
const CourseCard = ({ course }) => {
  const title = course?.title ?? "Curso sin título";
  const categoryTitle = course?.categoryTitle ?? course?.category?.title ?? "Sin categoría";
  const modulesCount = course?.modulesCount ?? 0;
  const href = course?.slug ?? (course?.id ? `/courses/${course.id}` : "#");
  const price = course?.price;
  const imgSrc = course?.thumbnail || "/images/placeholder.png";

  return (


    <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">

      <Link href={href}>
        <div className="relative w-full aspect-video rounded-md overflow-hidden">
          <Image
            src={imgSrc}
            alt={title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        <div className="flex flex-col pt-2">
          {/* Antes: group-hover:text-sky-700 */}
          <div className="text-lg md:text-base font-medium group-hover:text-[#0A5364] line-clamp-2">
            {title}
          </div>

          <p className="text-xs text-muted-foreground">{categoryTitle}</p>

          <div className="my-3 flex items-center gap-x-2 text-sm md:text-xs">
            <div className="flex items-center gap-x-1 text-slate-500">
              <BookOpen className="w-4" />
              <span>
                {modulesCount} {modulesCount === 1 ? "capítulo" : "capítulos"}
              </span>
            </div>
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-between mt-4">
        {/* Acento opcional en hover: dorado */}
        <p className="text-md md:text-sm font-medium text-slate-700 group-hover:text-[#E7B958] transition">
          {typeof price === "number" ? formatPrice(price) : (price ?? "Gratis")}
        </p>
        {/* puedes agregar aquí un botón si lo necesitas */}
      </div>
    </div>
  );
};

// -------------------- Metadata --------------------
export const metadata = {
  title: "Catálogo | ByTechCode",
  description: "Explora todos los cursos disponibles.",
};

// -------------------- Página --------------------
const CatalogPage = async () => {
  const raw = Array.isArray(extra) ? extra : [extra];
  const prepared = raw.map(prepareJsonCourse);
  const jsonCourses = uniquifyKeys(prepared);

  return (
    <>
           <CursosHero />

    <section className="container space-y-6 py-8 md:py-12 lg:py-24">

      <div className="flex items-center justify-between">
 
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-sm font-medium hover:opacity-80 flex items-center gap-1"
          >
            <ArrowLeftIcon className="h-4 w-4" /> Inicio
          </Link>
        </div>

        <SectionTitle>Cursos</SectionTitle>
        <div className="w-[72px]" aria-hidden />
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
        {jsonCourses.map((course) => (
          <CourseCard key={course._key} course={course} />
        ))}
      </div>
    </section>
        </>

  );
};

export default CatalogPage;
