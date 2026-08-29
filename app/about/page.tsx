"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const experiences = [
  {
    company: "Corporación BPO Center",
    period: "Sept. 2024 – Actualidad",
    role: "Gestor de Aplicaciones Móviles & Data Analyst",
    achievements: [
      "Administración y evolución de SMART PDV como vínculo entre clientes, equipos de campo, operaciones y tecnología.",
      "Dashboards en Power BI y Microsoft Fabric para más de 15 clientes de outsourcing.",
      "Modelado de operaciones de cientos de usuarios, con hasta 7.958 visitas mensuales y seguimiento de KPIs.",
      "Aplicaciones e integraciones con AppSheet, Apps Script, Node.js, Express, SQL, correo y WhatsApp.",
    ],
  },
  {
    company: "DIMA Ltda.",
    period: "Feb. 2024 – Jul. 2024",
    role: "Consultor de Business Solutions",
    achievements: [
      "Funcionalidades y reportes para Microsoft Dynamics 365 Business Central con AL y Report Builder.",
      "Configuración funcional de flujos de caja y presupuestos contables.",
      "Levantamiento de requerimientos, casos de uso, mockups y especificaciones de reporting.",
      "Participación en kickoffs, demostraciones y capacitaciones a clientes.",
    ],
  },
];

const skillGroups = [
  {
    title: "BI y datos",
    icon: "▦",
    items: [
      "Power BI",
      "DAX",
      "Power Query",
      "Microsoft Fabric",
      "Modelado de datos",
      "KPIs",
      "Excel",
      "Looker Studio",
    ],
  },
  {
    title: "Desarrollo y automatización",
    icon: "⌘",
    items: [
      "JavaScript",
      "Node.js",
      "Express",
      "AppSheet",
      "Google Apps Script",
      "PHP",
      "Laravel",
      "Tailwind CSS",
    ],
  },
  {
    title: "Datos e integraciones",
    icon: "↗",
    items: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "Firebase",
      "APIs REST",
      "WhatsApp Cloud API",
      "Google Workspace",
      "Business Central",
    ],
  },
  {
    title: "Cloud y gestión",
    icon: "☁",
    items: [
      "GitHub",
      "Render",
      "Vercel",
      "Nginx",
      "PM2",
      "Cloudflare",
      "Scrum",
      "Kanban",
      "Jira",
      "Trello",
    ],
  },
];

const metrics = [
  { value: "15+", label: "clientes de outsourcing" },
  { value: "7.958", label: "visitas modeladas al mes" },
  { value: "2021–2025", label: "Ingeniería de Sistemas" },
  { value: "End-to-end", label: "análisis, desarrollo y soporte" },
];

const recognitions = [
  "3.er lugar en la 1.ª Competencia Internacional de Robótica, categoría Robofut.",
  "Evaluador de la 12.ª Olimpiada Científica Estudiantil Plurinacional, área de Robótica.",
  "Participante de la 3.ª Olimpiada Boliviana de Ciencia y Tecnología – IA Robotic Sudam.",
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto space-y-16 md:space-y-20">
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-center"
        >
          <div className="relative w-44 h-44 md:w-56 md:h-56 mx-auto rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl rotate-[-2deg]">
            <Image
              src="/ROGER.jpeg"
              alt="Roger Bilbao Quiroz"
              fill
              sizes="224px"
              className="object-cover object-top"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
              SOBRE MÍ
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Diseño soluciones que conectan datos, personas y procesos.
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              Soy Roger Bilbao Quiroz, Ingeniero de Sistemas y Data & Automation
              Developer. Traduzco necesidades operativas en productos
              tecnológicos y acompaño todo su ciclo: análisis, desarrollo,
              pruebas, despliegue, documentación, capacitación y soporte.
            </p>
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-2">
              {[
                "Resolución de problemas",
                "Comunicación con clientes",
                "Liderazgo",
                "Equipos multidisciplinarios",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-xs bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <section
          aria-label="Resultados destacados"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl p-4 md:p-5 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border border-indigo-500/15"
            >
              <p className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {metric.value}
              </p>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {metric.label}
              </p>
            </div>
          ))}
        </section>

        <section>
          <SectionHeading
            eyebrow="TRAYECTORIA"
            title="Experiencia profesional"
            description="Experiencia desarrollando y operando soluciones empresariales en contextos reales."
          />
          <div className="relative max-w-4xl mx-auto mt-10 pl-6 md:pl-10 border-l border-indigo-500/30 space-y-8">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.company}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative bg-white/85 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5 md:p-7 shadow-sm"
              >
                <span className="absolute -left-[31px] md:-left-[47px] top-8 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-slate-50 dark:ring-slate-950" />
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <h3 className="text-xl font-semibold">
                    {experience.company}
                  </h3>
                  <span className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-medium whitespace-nowrap">
                    {experience.period}
                  </span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 mb-5">
                  {experience.role}
                </p>
                <ul className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {experience.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-3">
                      <span className="text-indigo-500" aria-hidden="true">
                        ✓
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="STACK"
            title="Competencias técnicas"
            description="Herramientas agrupadas por el tipo de problema que ayudan a resolver."
          />
          <div className="grid md:grid-cols-2 gap-4 mt-10">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5 md:p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition motion-reduce:transform-none"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold"
                    aria-hidden="true"
                  >
                    {group.icon}
                  </span>
                  <h3 className="font-semibold">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs rounded-full bg-slate-100 dark:bg-indigo-500/10 border border-slate-200 dark:border-indigo-500/20 text-slate-700 dark:text-indigo-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-5">
          <InfoPanel title="Educación y formación" icon="⌁">
            <p className="font-semibold text-slate-800 dark:text-slate-100">
              Licenciatura en Ingeniería de Sistemas
            </p>
            <p className="mb-4">
              Universidad Privada Domingo Savio · 2021 – 2025
            </p>
            <ul className="space-y-2">
              <li>
                Data Analytics Básico y Power BI Experto – Power BI Bolivia
              </li>
              <li>MySQL Server – Crehana</li>
              <li>Taller de Reporting Services – UPDS</li>
            </ul>
          </InfoPanel>
          <InfoPanel title="Reconocimientos" icon="✦">
            <ul className="space-y-3">
              {recognitions.map((recognition) => (
                <li key={recognition}>{recognition}</li>
              ))}
            </ul>
          </InfoPanel>
        </section>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-2">
        {eyebrow}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      <p className="text-slate-600 dark:text-slate-400 mt-3">{description}</p>
    </div>
  );
}

function InfoPanel({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gradient-to-br from-white to-indigo-50/60 dark:from-white/5 dark:to-indigo-500/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 md:p-7 shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <span
          className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-lg"
          aria-hidden="true"
        >
          {icon}
        </span>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
}
