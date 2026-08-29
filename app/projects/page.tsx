"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

type Project = {
  id: number;
  type: "operations" | "bi" | "automation";
  eyebrow: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  metric: string;
  technologies: string[];
};

const projects: Project[] = [
  {
    id: 1,
    type: "operations",
    eyebrow: "OPERACIONES EN CAMPO",
    title: "Monitoreo integral de visitas y puntos de venta",
    challenge:
      "Centralizar la información producida por cientos de usuarios en campo y convertirla en indicadores operativos confiables.",
    solution:
      "Módulos de visitas, asistencia, inventario, Trade Marketing, geolocalización y cumplimiento, conectados con modelos y dashboards de seguimiento.",
    result:
      "Visibilidad de productividad, cobertura, objetivos diarios, stock, quiebres y desempeño por punto de venta.",
    metric: "Hasta 7.958 visitas/mes",
    technologies: [
      "AppSheet",
      "Google Apps Script",
      "Power BI",
      "Microsoft Fabric",
    ],
  },
  {
    id: 2,
    type: "bi",
    eyebrow: "BUSINESS INTELLIGENCE",
    title: "Portales web para distribuir analítica de negocio",
    challenge:
      "Compartir dashboards con clientes internos y externos manteniendo una experiencia centralizada y accesos diferenciados.",
    solution:
      "Portales con Power BI Embedded, autenticación, generación de tokens y reglas de visualización según usuario, cliente o área operativa.",
    result:
      "Distribución ordenada de reportes y una experiencia de consulta adaptada a cada perfil de negocio.",
    metric: "Acceso segmentado por perfil",
    technologies: [
      "Power BI Embedded",
      "Microsoft Fabric",
      "Azure AD",
      "Node.js",
      "Apps Script",
    ],
  },
  {
    id: 3,
    type: "automation",
    eyebrow: "AUTOMATIZACIÓN",
    title: "Comunicaciones e inscripciones automatizadas",
    challenge:
      "Reducir el trabajo manual de registrar participantes y distribuir información logística de manera personalizada.",
    solution:
      "Formularios, webhooks y flujos de correo con plantillas HTML, archivos adjuntos, invitaciones, confirmaciones y cronogramas.",
    result:
      "Procesos repetibles, comunicaciones consistentes y mayor trazabilidad para ASOBOGH y Human Value.",
    metric: "Flujos personalizados end-to-end",
    technologies: [
      "Google Apps Script",
      "Google Workspace",
      "Webhooks",
      "HTML",
    ],
  },
];

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-3">
            CASOS DE ESTUDIO
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Soluciones construidas para operar mejor
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Proyectos que combinan datos, automatización e integraciones para
            resolver necesidades empresariales concretas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5 lg:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.15 }}
              className="group bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-indigo-500/30 transition motion-reduce:transform-none flex flex-col"
            >
              <ProjectVisual type={project.type} />

              <div className="p-5 md:p-6 flex flex-col flex-1">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-2">
                  {project.eyebrow}
                </p>
                <h2 className="text-xl font-bold leading-snug mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                  {project.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                  {project.solution}
                </p>

                <div className="rounded-xl bg-indigo-500/8 dark:bg-indigo-500/10 border border-indigo-500/15 px-4 py-3 mb-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Resultado destacado
                  </p>
                  <p className="font-semibold text-indigo-700 dark:text-indigo-300 mt-0.5">
                    {project.metric}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <details className="mt-auto group/details border-t border-slate-200 dark:border-white/10 pt-4">
                  <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    Ver caso completo
                    <span
                      className="group-open/details:rotate-45 transition text-lg"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200">
                        Desafío:
                      </strong>{" "}
                      {project.challenge}
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200">
                        Impacto:
                      </strong>{" "}
                      {project.result}
                    </div>
                  </div>
                </details>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 md:mt-16 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-7 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-xl shadow-indigo-600/15">
          <div>
            <p className="text-indigo-100 text-sm mb-1">
              ¿Tienes un proceso que podría funcionar mejor?
            </p>
            <h2 className="text-2xl md:text-3xl font-bold">
              Convirtamos esa necesidad en una solución medible.
            </h2>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50 hover:-translate-y-0.5 transition"
          >
            Hablemos del proyecto
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ type }: { type: Project["type"] }) {
  if (type === "operations") {
    return (
      <div
        className="h-44 p-5 bg-gradient-to-br from-blue-600/20 via-indigo-500/10 to-transparent border-b border-slate-200 dark:border-white/10"
        aria-hidden="true"
      >
        <div className="h-full rounded-xl bg-white/80 dark:bg-slate-950/60 border border-white/70 dark:border-white/10 p-3 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="h-2 w-20 rounded bg-slate-200 dark:bg-white/10" />
            <div className="w-6 h-6 rounded-md bg-blue-500/15 text-blue-500 flex items-center justify-center text-xs">
              ⌖
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {["78%", "124", "92%"].map((value) => (
              <div
                key={value}
                className="rounded-md bg-slate-50 dark:bg-white/5 p-2"
              >
                <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400">
                  {value}
                </p>
                <div className="h-1 mt-1 rounded bg-blue-500/20" />
              </div>
            ))}
          </div>
          <div className="h-12 flex items-end gap-1.5">
            {[35, 55, 45, 78, 62, 88, 72, 95].map((height) => (
              <div
                key={height}
                className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-indigo-400"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "bi") {
    return (
      <div
        className="h-44 p-5 bg-gradient-to-br from-purple-600/20 via-fuchsia-500/10 to-transparent border-b border-slate-200 dark:border-white/10"
        aria-hidden="true"
      >
        <div className="h-full rounded-xl bg-white/80 dark:bg-slate-950/60 border border-white/70 dark:border-white/10 shadow-sm overflow-hidden">
          <div className="h-7 border-b border-slate-200 dark:border-white/10 flex items-center gap-1.5 px-3">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <div className="h-2 w-20 ml-3 bg-slate-200 dark:bg-white/10 rounded" />
          </div>
          <div className="grid grid-cols-[0.55fr_1fr] gap-3 p-3 h-[calc(100%-1.75rem)]">
            <div className="rounded-lg bg-purple-500/10 flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full border-[7px] border-purple-500 border-r-purple-200 dark:border-r-purple-950" />
              <div className="h-1.5 w-12 bg-purple-500/20 rounded mt-2" />
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="h-8 rounded bg-fuchsia-500/10" />
                <div className="h-8 rounded bg-purple-500/10" />
              </div>
              <div className="h-12 rounded bg-gradient-to-r from-purple-500/15 to-fuchsia-500/10 flex items-end gap-1 p-2">
                {[50, 85, 65, 95, 75].map((height) => (
                  <span
                    key={height}
                    className="flex-1 bg-purple-500 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-44 p-5 bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-transparent border-b border-slate-200 dark:border-white/10"
      aria-hidden="true"
    >
      <div className="h-full rounded-xl bg-white/80 dark:bg-slate-950/60 border border-white/70 dark:border-white/10 p-4 shadow-sm flex items-center justify-between gap-2">
        <div className="w-14 h-14 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl">
          ✉
        </div>
        <div className="flex-1 flex items-center">
          <div className="h-px flex-1 bg-emerald-500/30" />
          <span className="text-emerald-500 px-1">›</span>
          <div className="h-px flex-1 bg-emerald-500/30" />
        </div>
        <div className="space-y-2">
          <div className="w-16 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-600 text-xs">
            Webhook
          </div>
          <div className="w-16 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-600 text-xs">
            Envío ✓
          </div>
        </div>
      </div>
    </div>
  );
}
