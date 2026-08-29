"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type Project = {
  id: number;
  eyebrow: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  metric: string;
  technologies: string[];
  images: Array<{ src: string; alt: string }>;
};

const projects: Project[] = [
  {
    id: 1,
    eyebrow: "OPERACIONES Y TRADE MARKETING",
    title: "Monitoreo integral de operaciones en campo",
    challenge:
      "Centralizar la información producida por cientos de usuarios y convertirla en indicadores operativos confiables.",
    solution:
      "Módulos de visitas, asistencia, inventario, ventas, geolocalización y cumplimiento conectados con dashboards de seguimiento.",
    result:
      "Visibilidad de productividad, cobertura, ventas, stock, quiebres y desempeño por punto de venta.",
    metric: "+7.500 registros mensuales",
    technologies: [
      "AppSheet",
      "Google Apps Script",
      "Power BI",
      "Microsoft Fabric",
    ],
    images: [
      {
        src: "/dashboard-operaciones-campo.png",
        alt: "Dashboard de asistencia, visitas, geolocalización y evidencia fotográfica",
      },
      {
        src: "/dashboard-ventas-trade-marketing.png",
        alt: "Dashboard de ventas e impulsación por mercado, producto y departamento",
      },
    ],
  },
  {
    id: 2,
    eyebrow: "BUSINESS INTELLIGENCE",
    title: "Portal web para distribuir tableros BI",
    challenge:
      "Compartir reportes con clientes internos y externos manteniendo una experiencia centralizada y accesos diferenciados.",
    solution:
      "Portal de Business Intelligence con autenticación, catálogo de tableros y reglas de visualización según usuario, cliente o área operativa.",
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
    images: [
      {
        src: "/portal-business-intelligence.png",
        alt: "Portal web con catálogo centralizado de tableros de Power BI",
      },
    ],
  },
  {
    id: 3,
    eyebrow: "DESARROLLO Y AUTOMATIZACIÓN",
    title: "Sistema web y flujos empresariales automatizados",
    challenge:
      "Centralizar el acceso a soluciones internas y reducir tareas manuales de registro y comunicación con usuarios.",
    solution:
      "Sistema web empresarial complementado con formularios, integraciones y comunicaciones automatizadas mediante plantillas y servicios conectados.",
    result:
      "Una experiencia de acceso consistente y procesos repetibles con mayor trazabilidad para las operaciones.",
    metric: "Sistema web + automatizaciones",
    technologies: ["Node.js", "Express", "SQL", "APIs", "Google Apps Script"],
    images: [
      {
        src: "/sistema-web-empresarial.png",
        alt: "Pantalla de acceso de un sistema web empresarial desarrollado para Human Value y BPO Center",
      },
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
            Proyectos reales que combinan datos, automatización e integraciones
            para resolver necesidades empresariales concretas.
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
              <ProjectImage project={project} />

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
                    {project.images.length > 1 && (
                      <a
                        href={project.images[1].src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block pt-1"
                        aria-label={`Abrir captura: ${project.images[1].alt}`}
                      >
                        <Image
                          src={project.images[1].src}
                          alt={project.images[1].alt}
                          width={720}
                          height={380}
                          className="rounded-lg border border-slate-200 dark:border-white/10 hover:opacity-90 transition"
                        />
                        <span className="block text-xs text-indigo-600 dark:text-indigo-400 mt-2">
                          Ver segundo tablero ↗
                        </span>
                      </a>
                    )}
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

function ProjectImage({ project }: { project: Project }) {
  const image = project.images[0];

  return (
    <a
      href={image.src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir captura: ${image.alt}`}
      className="relative block aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/10"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 370px"
        className="object-cover object-top group-hover:scale-[1.02] transition duration-300 motion-reduce:transform-none"
      />
      <span className="absolute bottom-3 left-3 rounded-full bg-slate-950/75 text-white text-[10px] font-medium px-3 py-1.5 backdrop-blur">
        Captura real del proyecto
      </span>
    </a>
  );
}
