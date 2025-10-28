import React from 'react';
import Logo from './logo';
import { Facebook, Twitter, Github } from 'lucide-react';

const SiteFooter = () => {
  return (
    <footer className="w-full border-t-4 border-[#0A5364] bg-[#9FB0AE]">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between py-6 px-4 md:h-24 gap-4">

        {/* Izquierda: Logo + texto */}
        <div className="flex items-center gap-3">
          <Logo />
          <p className="text-sm text-slate-900">
            Desarrollado por <span className="font-semibold">Bytechcode © 2025</span>
          </p>
        </div>

        {/* Derecha: Redes sociales */}
        <div className="flex items-center gap-4 text-slate-900">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition"
            aria-label="Facebook"
          >
            <Facebook size={20} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition"
            aria-label="Twitter"
          >
            <Twitter size={20} />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default SiteFooter;
