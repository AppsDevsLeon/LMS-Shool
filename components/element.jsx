import Image from 'next/image';
import React from 'react';

const Elemento = () => {
    return (
        <div className='bg-darkBlue min-h-screen px-0 py-12'>

            {/* Sección 1 */}
            <div className='w-full h-screen bg-fuchsia-50 p-6 flex flex-col md:flex-row items-center pt-5 pb-10 pl-10'>
                <div className='md:w-1/2 text-center md:text-left pt-10 pb-10'>
                    <h3 className='text-blue-600 font-semibold text-lg mb-2'>Acelera tu aprendizaje</h3>
                    <h2 className='text-gray-800 font-bold text-5xl mb-4'>Aprende Haciendo</h2>
                    <p className='text-gray-600'>
                        Aprende habilidades de programación, desde principiante absoluto hasta un dominio avanzado.
                        Creamos cursos basados en proyectos para ayudarte a aprender de forma profesional y sentirte como un desarrollador completo.
                    </p>
                </div>

                <div className='md:w-1/2 flex justify-center mt-6 md:mt-0'>
                    <Image
                        src="/assets/images/two.png"
                        alt='Aprende haciendo'
                        width={500}
                        height={400}
                        className='rounded-lg'
                    />
                </div>
            </div>

            {/* Sección 2 */}
            <div className='w-full h-screen bg-blue-50 p-6 flex flex-col md:flex-row items-center pt-5 pb-10 pl-10'>
                <div className='md:w-1/2 flex justify-center mb-6 md:mb-0'>
                    <Image
                        src="/assets/images/one.png"
                        alt='Pon en práctica lo aprendido'
                        width={500}
                        height={400}
                        className='rounded-lg'
                    />
                </div>

                <div className='md:w-1/2 text-center md:text-left'>
                    <h3 className='text-green-600 font-semibold text-lg mb-2'>Lecciones paso a paso</h3>
                    <h2 className='text-gray-800 font-bold text-5xl mb-4'>
                        Pon en Práctica<br />Lo Aprendido
                    </h2>
                    <p className='text-gray-600'>
                        Aplica lo que has aprendido con proyectos del mundo real y adquiere todo lo necesario para llevar tu carrera al siguiente nivel.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default Elemento;
