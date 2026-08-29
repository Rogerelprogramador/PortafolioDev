"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const tech = [
  "Power BI",
  "Microsoft Fabric",
  "AppSheet",
  "Google Apps Script",
  "Node.js",
  "SQL",
];

const metrics = [
  { value: "15+", label: "clientes atendidos" },
  { value: "+7.500", label: "registros mensuales generados" },
  { value: "3", label: "áreas de especialidad" },
];

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="min-h-[calc(100svh-5rem)] flex items-center py-10 md:py-16">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="order-2 md:order-1 flex flex-col items-center"
        >
          <div className="relative">
            <div className="absolute inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 blur-3xl opacity-35 rounded-full" />
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 lg:w-80 lg:h-80 rounded-full border border-slate-200 dark:border-white/20 bg-white/70 dark:bg-white/5 overflow-hidden shadow-2xl">
              <Image
                src="/ROGER.jpeg"
                alt="Roger Bilbao Quiroz"
                fill
                priority
                sizes="(max-width: 768px) 240px, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-7 max-w-md">
            {tech.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 shadow-sm dark:shadow-none"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="order-1 md:order-2 text-center md:text-left"
        >
          <div className="inline-flex mb-4 px-4 py-2 text-xs sm:text-sm rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-medium">
            Data & Automation Developer • BI Analyst
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] mb-5 tracking-tight">
            Hola, soy
            <span className="block bg-gradient-to-r from-indigo-500 to-purple-500 text-transparent bg-clip-text">
              Roger Bilbao Quiroz
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 max-w-2xl mb-4">
            Convierto datos y procesos operativos en soluciones digitales que
            permiten decidir mejor y trabajar más rápido.
          </p>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mb-7 leading-relaxed">
            Diseño dashboards, automatizo flujos e integro plataformas con Power
            BI, Microsoft Fabric, AppSheet, Apps Script, Node.js y SQL.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 mb-7">
            <Link
              href="/projects"
              className="px-7 py-3.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 hover:-translate-y-0.5 transition shadow-lg shadow-indigo-600/20"
            >
              Ver casos de estudio
            </Link>
            <a
              href="/RogerBilbaoDataAutomationBI.pdf"
              download
              className="px-7 py-3.5 border border-slate-300 dark:border-white/10 rounded-xl font-medium hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              Descargar CV
            </a>
          </div>

          <div className="flex justify-center md:justify-start items-center gap-5 text-sm mb-8">
            <Link
              href="/contact"
              className="text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4"
            >
              Hablemos de tu proyecto
            </Link>
            <a
              href="https://linkedin.com/in/rogerbilbaois"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              LinkedIn ↗
            </a>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 px-2 sm:px-4 py-3 text-center"
              >
                <p className="text-lg sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {metric.value}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-tight">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
