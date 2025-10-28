// app/(main)/courses/_components/CourseCardJson.jsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";
import { BookOpen } from "lucide-react";

/**
 * Gemelo de tu CourseCard para cursos que vienen del JSON.
 * Espera que prepareJsonCourse ya haya generado:
 * - id (único/estable) y slug
 * - thumbnail válido
 */
const CourseCardJson = ({ course }) => {
  const title = course?.title ?? course?.name ?? "Curso sin título";
  const categoryTitle =
    course?.categoryTitle ?? course?.category?.title ?? "Sin categoría";

  const modulesCount =
    course?.modulesCount ??
    (Array.isArray(course?.modules) ? course.modules.length : 0);

  const href =
    course?.slug ??
    course?.href ??
    (course?.id ? `/courses/${course.id}` : "#");

  const imgSrc =
    course?.thumbnail ||
    course?.imageUrl ||
    course?.coverUrl ||
    "/images/placeholder.png";

  const price = course?.price;

  return (
    <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
      <Link href={href}>
        <div className="relative w-full aspect-video rounded-md overflow-hidden">
          <Image
            src={imgSrc}
            alt={title}
            className="object-cover"
            fill
            // Si usas dominios externos no listados en next.config.js,
            // puedes habilitar temporalmente:
            // unoptimized
          />
        </div>

        <div className="flex flex-col pt-2">
          <div className="text-lg md:text-base font-medium group-hover:text-sky-700 line-clamp-2">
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
        <p className="text-md md:text-sm font-medium text-slate-700">
          {typeof price === "number"
            ? formatPrice(price)
            : price
            ? String(price)
            : "Gratis"}
        </p>
        {/* Si quieres, aquí puedes añadir un botón/acción */}
        {/* <EnrollCourse asLink courseId={course?.id} /> */}
      </div>
    </div>
  );
};

export default CourseCardJson;
