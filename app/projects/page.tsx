"use client";

import { motion } from "framer-motion";

type Project = {
  id: number;
  titulo: string;
  descripcion: string;
  tecnologias: string[];
};

const proyectos: Project[] = [
  {
    id: 1,
    titulo: "Monitoreo de operaciones en campo",
    descripcion:
      "Implementación de módulos de visitas, asistencia, inventario, reportería Trade Marketing, geolocalización y control de cumplimiento. Los dashboards permiten analizar productividad, cobertura, objetivos diarios, stock, quiebres y puntos de venta.",
    tecnologias: [
      "AppSheet",
      "Google Apps Script",
      "Power BI",
      "Microsoft Fabric",
    ],
  },
  {
    id: 2,
    titulo: "Portales web de Business Intelligence",
    descripcion:
      "Desarrollo de portales para embeber y distribuir dashboards de Power BI a clientes internos y externos, con autenticación, generación de tokens y control de acceso a reportes según usuario, cliente o área operativa.",
    tecnologias: [
      "Power BI Embedded",
      "Microsoft Fabric",
      "Azure AD",
      "Node.js",
      "Google Apps Script",
    ],
  },
  {
    id: 3,
    titulo: "Automatización de comunicaciones e inscripciones",
    descripcion:
      "Creación de flujos para envío masivo y personalizado de correos con plantillas HTML, adjuntos e información logística. Incluye formularios de inscripción y confirmaciones automatizadas para ASOBOGH y Human Value.",
    tecnologias: ["Google Apps Script", "Google Workspace", "Webhooks", "HTML"],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* TITLE */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Proyectos Destacados
          </h1>

          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Soluciones empresariales que conectan datos, automatización y
            desarrollo para mejorar el control operativo y acelerar la toma de
            decisiones.
          </p>
        </motion.div>

        {/* GRID */}

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {proyectos.map((proj) => (
            <motion.div
              key={proj.id}
              variants={item}
              whileHover={{ scale: 1.05 }}
              className="group bg-white/80 dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 rounded-xl p-6 transition hover:border-indigo-500/40 hover:shadow-xl shadow-sm dark:shadow-none"
            >
              {/* ICON */}

              <div className="mb-4 w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-indigo-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 17v-6h13M9 7v10M3 17h6M3 7h6"
                  />
                </svg>
              </div>

              {/* TITLE */}

              <h2 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition">
                {proj.titulo}
              </h2>

              {/* DESCRIPTION */}

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                {proj.descripcion}
              </p>

              {/* TECH STACK */}

              <div className="flex flex-wrap gap-2">
                {proj.tecnologias.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
