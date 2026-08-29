"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Sobre mí", path: "/about" },
    { name: "Proyectos", path: "/projects" },
    { name: "Contacto", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/80 dark:bg-black/40 border-b border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-6 py-3.5">
        {/* LOGO */}

        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold">
            RB
          </div>

          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Roger Bilbao
          </span>
        </Link>

        {/* DESKTOP MENU */}

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((link) => {
            const active = pathname === link.path;

            return (
              <Link
                key={link.name}
                href={link.path}
                className={`relative transition
${active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"}`}
              >
                {link.name}

                {active && (
                  <motion.span
                    layoutId="navbar-active"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-indigo-400"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition"
          >
            Contactar
          </Link>
        </div>

        {/* MOBILE BUTTON */}

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition"
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-black/80 backdrop-blur-xl overflow-hidden"
          >
            <nav className="flex flex-col items-stretch px-5 py-4 gap-1">
              {links.map((link) => {
                const active = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => setOpen(false)}
                    className={`px-4 py-3 rounded-lg text-center transition ${
                      active
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
