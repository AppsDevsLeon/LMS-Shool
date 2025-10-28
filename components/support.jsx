import Image from 'next/image';
import React from 'react';
import ByTechCode from './by-tech-code-logo'

const Soporte = () => {
    return (
        <div className='bg-darkBlue text-black py-5 px-4 md:px-16'>
            <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center space-y-12 md:space-y-0 md:space-x-8'>

                {/* Texto */}
                <div className='flex-1'>
                    <p className='mt-5 text-3xl font-bold leading-tight text-gray-900 sm:leading-tight sm:text-5xl lg:leading-tight font-poppins'>
                        <span className='relative inline-flex sm:inline'>
                            <span className='bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] blur-lg filter opacity-30 w-full h-full absolute inset-0'>
                            </span>
                            <span className='relative'>Contáctanos si necesitas ayuda</span>
                        </span>
                    </p>

                    <p className='text-black leading-relaxed mb-8 mt-8'>
                        Soy el fundador de <ByTechCode size="sm" inline={true} /> y uno de los instructores en línea más reconocidos a nivel mundial.
                        <br />
                        La misión de nuestra academia es ayudar a desarrolladores —principiantes o profesionales— a mejorar sus habilidades, aumentar sus ingresos y transformar positivamente sus vidas a través de la educación tecnológica.
                    </p>

                    <div className='flex flex-wrap gap-4'>
                        <a href="#" className='bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-800 transition'>
                            Contáctanos
                        </a>

                        <a href="#" className='bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-900 transition'>
                            Llamar al soporte
                        </a>
                    </div>
                </div>

                {/* Imagen */}
                <div className='flex-1 flex justify-center'>
                    <Image
                        src="/assets/images/support1.png"
                        alt='Soporte'
                        width={500}
                        height={400}
                        className='rounded-lg'
                    />
                </div>

            </div>
        </div>
    );
};

export default Soporte;
