"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Corporación BPO Center",
    period: "Sept. 2024 – Actualidad",
    role: "Gestor de Aplicaciones Móviles & Data Analyst",
    achievements: [
      "Administro y evoluciono SMART PDV, conectando a clientes, equipos de campo, operaciones y tecnología.",
      "Diseño dashboards en Power BI y Microsoft Fabric para más de 15 clientes de outsourcing.",
      "Modelo operaciones de cientos de usuarios, con hasta 7.958 visitas mensuales y seguimiento de KPIs.",
      "Desarrollo aplicaciones con AppSheet y Apps Script, además de soluciones web e integraciones con Node.js, Express, SQL, correo y WhatsApp.",
      "Gestiono versiones, despliegues, documentación, soporte y capacitación a usuarios.",
    ],
  },
  {
    company: "DIMA Ltda.",
    period: "Feb. 2024 – Jul. 2024",
    role: "Consultor de Business Solutions",
    achievements: [
      "Desarrollé funcionalidades y reportes en Microsoft Dynamics 365 Business Central con lenguaje AL y Microsoft Report Builder.",
      "Participé en la configuración funcional de flujos de caja y presupuestos contables.",
      "Levanté requerimientos, casos de uso y especificaciones para proyectos de reporting y personalización.",
      "Elaboré mockups funcionales y participé en kickoffs, demostraciones y capacitaciones a clientes.",
    ],
  },
];

const skillGroups = [
  {
    title: "Business Intelligence y datos",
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
    items: [
      "JavaScript",
      "Node.js",
      "Express",
      "EJS",
      "AppSheet",
      "Google Apps Script",
      "PHP",
      "Laravel",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Bases de datos e integraciones",
    items: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "Firebase",
      "APIs REST",
      "WhatsApp Cloud API",
      "Google Workspace",
      "Dynamics 365 Business Central",
    ],
  },
  {
    title: "Cloud y gestión tecnológica",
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

const recognitions = [
  "Tercer lugar en la 1.ª Competencia Internacional de Robótica, categoría Robofut.",
  "Evaluador de la 12.ª Olimpiada Científica Estudiantil Plurinacional Boliviana, área de Robótica.",
  "Participante de la 3.ª Olimpiada Boliviana de Ciencia y Tecnología – IA Robotic Sudam.",
];

export default function About() {
  return (
    <section className="relative py-24 px-6 flex justify-center">
      <div className="max-w-6xl w-full space-y-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg">
            RB
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Roger Bilbao Quiroz
          </h1>
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-6">
            DATA & AUTOMATION DEVELOPER • BI ANALYST
          </p>
          <p className="text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Ingeniero de Sistemas especializado en Business Intelligence,
            automatización de procesos y desarrollo de soluciones empresariales.
            Integro información entre plataformas y gestiono el ciclo completo
            de cada solución: análisis, desarrollo, pruebas, despliegue,
            documentación y soporte.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          <InfoCard title="Contacto">
            <p>📞 +591 73693355</p>
            <p>📧 rogerbilbaoquiroz@gmail.com</p>
            <p>📍 Santa Cruz de la Sierra, Bolivia</p>
          </InfoCard>
          <InfoCard title="Formación">
            <p className="font-medium">Ingeniería de Sistemas</p>
            <p>Universidad Privada Domingo Savio</p>
            <p>2021 – 2025</p>
          </InfoCard>
          <InfoCard title="Idiomas y red profesional">
            <p>Español nativo</p>
            <p>Inglés técnico</p>
            <a
              href="https://linkedin.com/in/rogerbilbaois"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              linkedin.com/in/rogerbilbaois
            </a>
          </InfoCard>
        </motion.div>

        <section>
          <h2 className="text-3xl font-bold mb-12 text-center">
            Experiencia profesional
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-white/80 dark:bg-white/5 backdrop-blur border border-slate-200 dark:border-white/10 rounded-xl p-7 shadow-sm dark:shadow-none"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
                    {experience.company}
                  </h3>
                  <span className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {experience.period}
                  </span>
                </div>
                <p className="font-medium mb-5">{experience.role}</p>
                <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {experience.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-3">
                      <span className="text-indigo-500" aria-hidden="true">
                        •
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
          <h2 className="text-3xl font-bold mb-12 text-center">
            Competencias técnicas
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-6 shadow-sm dark:shadow-none"
              >
                <h3 className="font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-full bg-indigo-600/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-7 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold mb-5">Educación y formación</h2>
            <p className="font-semibold">
              Licenciatura en Ingeniería de Sistemas
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-5">
              Universidad Privada Domingo Savio · 2021 – 2025
            </p>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                • Data Analytics Básico y Power BI Experto – Power BI Bolivia
              </li>
              <li>• MySQL Server – Crehana</li>
              <li>• Taller de Reporting Services – UPDS</li>
            </ul>
          </div>
          <div className="bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-7 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold mb-5">Reconocimientos</h2>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {recognitions.map((recognition) => (
                <li key={recognition} className="flex gap-3">
                  <span className="text-indigo-500" aria-hidden="true">
                    •
                  </span>
                  <span>{recognition}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </section>
  );
}

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white/80 dark:bg-white/5 backdrop-blur border border-slate-200 dark:border-white/10 rounded-xl p-6 shadow-sm dark:shadow-none">
      <h2 className="font-semibold mb-3 text-indigo-600 dark:text-indigo-400">
        {title}
      </h2>
      <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 break-words">
        {children}
      </div>
    </div>
  );
}
