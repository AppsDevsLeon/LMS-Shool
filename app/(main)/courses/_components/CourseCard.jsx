import React from 'react';
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";
import { BookOpen } from "lucide-react";
import EnrollCourse from '@/components/enroll-course';

const CourseCard = ({ course }) => {
  const title = course?.title ?? "Curso sin título";
  const categoryTitle = course?.category?.title ?? "Sin categoría";
  const modulesCount = course?.modules?.length ?? 0;

  return (
    <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
      <Link key={course?.id} href={`/courses/${course?.id}`}>
        <div className="relative w-full aspect-video rounded-md overflow-hidden">
          <Image
            src={`/assets/images/courses/${course?.thumbnail}`}
            alt={title}
            className="object-cover"
            fill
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
              <span>{modulesCount} {modulesCount === 1 ? "capítulo" : "capítulos"}</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-between mt-4">
        <p className="text-md md:text-sm font-medium text-slate-700">
          {typeof course?.price === "number" ? formatPrice(course.price) : "Gratis"}
        </p>

        <EnrollCourse asLink={true} courseId={course?.id} />
      </div>
    </div>
  );
};

export default CourseCard;
