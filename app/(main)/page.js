import React from 'react';
import { SectionTitle } from '@/components/section-title';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { getCourseList } from '@/queries/courses';
import CourseCard from './courses/_components/CourseCard';
import HeroSlider from '@/components/hero-slider';

const HomePage = async () => {
  const courses = await getCourseList();

  // (Opcional) tus logos reales; si no los envías, el Hero usa defaults.
  const logos = [
    // { src: '/logos/uveg.svg', alt: 'UVEG' },
    // { src: '/logos/coachblockchain.svg', alt: 'CoachBlockchain' },
    // ...
  ];

  return (
    <>
      {/* ========= SLIDER con Acreditaciones + Oferta formativa ========= */}
      <HeroSlider logos={logos} />

      {/* ================== CURSOS ================== */}
      <section id="courses" className="container space-y-6 md:py-12 lg:py-24">
        <div className="flex items-center justify-between">
          <SectionTitle>Cursos</SectionTitle>
          <Link
            href="/courses"
            className="text-sm font-medium hover:opacity-80 flex items-center gap-1"
          >
            Ver todos <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
          {(courses || []).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;
