'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import Logo from './logo';
import { cn } from '@/lib/utils';

import { X, Menu } from 'lucide-react';
import { Button, buttonVariants } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import MobileNav from './mobile-nav';
import { useSession , signOut } from 'next-auth/react';

const MainNav = ({ items, children }) => {
  const { data: session } = useSession();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [loginSession, setLoginSession] = useState(null);
  const [loggedInUser, setLoggedInUser] = useState(null);

  // 🎯 Menú solicitado + extras para llenar la barra
  const NAV_ITEMS = [
    { title: 'Inicio',                          href: '/' },
    { title: 'Catálogo',                        href: '/catalog' },
    { title: 'Microcredenciales',               href: '/microcredenciales' },
    { title: 'Categorías',                      href: '/categorias' },
    { title: 'Sobre nosotros',                  href: '/about' },
    { title: 'Acreditaciones',                  href: '/acreditaciones' },
    { title: 'Contáctanos',                     href: '/contacto' },
    { title: 'FAQ',            href: '/faq' },
    { title: 'Blog',                            href: '/blog' },
  ];

  useEffect(() => {
    setLoginSession(session);
    async function fetchMe() {
      try {
        const response = await fetch('/api/me');
        const data = await response.json();
        setLoggedInUser(data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchMe();
  }, [session]);

  return (
    <>
      {/* ===== BARRA SUPERIOR (teal + logos + botones) ===== */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-black/10 bg-[#0A5364] text-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* IZQUIERDA: Logos (tú ya los tienes) */}
          <div className="flex items-center gap-6">
            <Link href="/" aria-label="Home">
              <Logo />
            </Link>
          </div>

          {/* DERECHA: acciones / avatar / botón móvil */}
          <nav className="flex items-center gap-3">
            {!loginSession && (
              <div className="items-center gap-3 hidden lg:flex">
                <Link
                  href="/register"
                  className={cn(
                    buttonVariants({ size: 'sm', variant: 'secondary' }),
                    'rounded-full bg-white/80 text-slate-900 hover:bg-white'
                  )}
                >
                  Registro
                </Link>
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ size: 'sm' }),
                    'rounded-full bg-[#D8A21C] text-black hover:bg-[#c79413]'
                  )}
                >
                  Conectar
                </Link>
              </div>
            )}

            {loginSession && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="cursor-pointer">
                    <Avatar className="h-9 w-9 ring-1 ring-white/40">
                      <AvatarImage src={loggedInUser?.profilePicture} alt="@user" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </div>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56 mt-2">
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href="/account">Profile</Link>
                  </DropdownMenuItem>

                  {loggedInUser?.role === 'instructor' && (
                    <DropdownMenuItem asChild className="cursor-pointer">
                      <Link href="/dashboard">
                        <strong>Instructor Dashboard</strong>
                      </Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href="/account/enrolled-courses">My Courses</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href="/account/certificates">Testimonials & Certificates</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <button
                      className="w-full text-left"
                      onClick={() => signOut()}
                    >
                      Logout
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Botón móvil */}
            <button
              className="flex items-center space-x-2 lg:hidden"
              onClick={() => setShowMobileMenu((v) => !v)}
              aria-label="Toggle menu"
            >
              {showMobileMenu ? <X /> : <Menu />}
            </button>
          </nav>
        </div>

        {/* ===== FRANJA DE NAVEGACIÓN (blanca con separadores teal) ===== */}
        <div className="border-t border-white/10 bg-white text-slate-900">
          <div className="container mx-auto px-4">
            <nav
              className="
                hidden lg:flex
                h-12 items-stretch
                divide-x divide-teal-300/60
                border-b border-teal-300/60
              "
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    flex-1
                    flex items-center justify-center text-sm font-medium
                    hover:bg-teal-50 transition
                  "
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            {/* Scroll horizontal en móvil para que se vea como pestañas */}
            <div className="lg:hidden">
              <div className="flex h-12 items-stretch overflow-x-auto border-b border-teal-300/60">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="
                      shrink-0 px-4
                      flex items-center
                      text-sm font-medium
                      hover:bg-teal-50 transition
                      border-r border-teal-300/60 last:border-r-0
                    "
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Separador para que el contenido no quede bajo las barras */}
      <div className="h-[112px]" aria-hidden />

      {/* ===== Panel móvil desplegable (si quieres tu MobileNav con la misma lista) ===== */}
      {showMobileMenu && (
        <div className="fixed inset-0 top-[112px] z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowMobileMenu(false)} />
          <div className="relative z-50 m-4 rounded-md border bg-popover text-popover-foreground shadow-md">
            <MobileNav items={NAV_ITEMS}>{children}</MobileNav>
          </div>
        </div>
      )}
    </>
  );
};

export default MainNav;
