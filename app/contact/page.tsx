"use client";

import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faCheck,
  faComment,
  faEnvelope,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

type FormData = { name: string; email: string; message: string };
type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
  form?: string;
};

const emailAddress = "rogerbilbaoquiroz@gmail.com";

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const validateField = (name: string, value: string) => {
    let error: string | undefined;
    if (name === "name" && !value.trim()) error = "El nombre es obligatorio";
    if (name === "email") {
      if (!value.trim()) error = "El correo es obligatorio";
      else if (!/\S+@\S+\.\S+/.test(value)) error = "Correo inválido";
    }
    if (name === "message" && !value.trim())
      error = "El mensaje es obligatorio";
    setErrors((previous) => ({ ...previous, [name]: error }));
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    validateField(name, value);
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!formData.email.trim()) newErrors.email = "El correo es obligatorio";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Correo inválido";
    if (!formData.message.trim())
      newErrors.message = "El mensaje es obligatorio";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;
    setSending(true);

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyux6r3VlaMb9iKel4zDVlakalWUeFBlfvvopJZo5jrvgj3pEHkH56cDuqiHyVXw0FBGQ/exec",
        {
          method: "POST",
          body: new URLSearchParams(formData),
          mode: "no-cors",
        },
      );
      setSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setErrors({ form: "Error de conexión. Intenta nuevamente." });
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-3">
            CONTACTO
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Hablemos de tu próximo proyecto
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Cuéntame qué proceso necesitas analizar, automatizar o convertir en
            una solución digital.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-5 md:gap-6 items-start">
          <aside className="space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-6 shadow-xl shadow-indigo-600/15">
              <p className="text-indigo-100 text-sm">Respuesta estimada</p>
              <p className="text-2xl font-bold mt-1">Dentro de 24 horas</p>
              <p className="text-indigo-100 text-sm mt-3 leading-relaxed">
                Disponible para proyectos de Business Intelligence,
                automatización e integraciones empresariales.
              </p>
            </div>

            <ContactLink
              icon="✉"
              label="Correo"
              value={emailAddress}
              href={`mailto:${emailAddress}`}
            >
              <button
                type="button"
                onClick={copyEmail}
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                {copied ? "Copiado ✓" : "Copiar"}
              </button>
            </ContactLink>
            <ContactLink
              icon="in"
              label="LinkedIn"
              value="rogerbilbaois"
              href="https://linkedin.com/in/rogerbilbaois"
              external
            />
            <ContactLink
              icon="↓"
              label="Currículum"
              value="PDF · 2 páginas"
              href="/RogerBilbaoDataAutomationBI.pdf"
              download
            />

            <a
              href="https://wa.me/59173693355"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-3.5 bg-green-500 hover:bg-green-600 text-white rounded-xl transition shadow-lg font-medium"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
              Chatear por WhatsApp
            </a>
          </aside>

          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/90 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-5 sm:p-7 md:p-8 shadow-xl dark:shadow-2xl"
          >
            {success ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-500/15 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="text-green-500 text-2xl"
                  />
                </div>
                <h2 className="text-2xl font-bold">Mensaje enviado</h2>
                <p className="text-slate-600 dark:text-slate-400">
                  Gracias por escribirme. Me comunicaré contigo lo antes
                  posible.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="text-2xl font-bold">Describe tu idea</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Los campos marcados son obligatorios.
                  </p>
                </div>
                {errors.form && (
                  <p className="text-red-600 dark:text-red-400 text-sm rounded-lg bg-red-500/10 p-3">
                    {errors.form}
                  </p>
                )}
                <FormField
                  id="name"
                  label="Nombre"
                  error={errors.name}
                  icon={faUser}
                >
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Tu nombre"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={sending}
                    className={inputClasses(Boolean(errors.name))}
                  />
                </FormField>
                <FormField
                  id="email"
                  label="Correo electrónico"
                  error={errors.email}
                  icon={faEnvelope}
                >
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="nombre@empresa.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={sending}
                    className={inputClasses(Boolean(errors.email))}
                  />
                </FormField>
                <FormField
                  id="message"
                  label="¿En qué puedo ayudarte?"
                  error={errors.message}
                  icon={faComment}
                >
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Cuéntame el objetivo, el proceso actual y el resultado que buscas..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={sending}
                    className={`${inputClasses(Boolean(errors.message))} resize-none`}
                  />
                </FormField>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition shadow-lg shadow-indigo-600/20"
                >
                  {sending ? "Enviando..." : "Enviar mensaje"}
                </button>
                <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                  Tu información se utilizará únicamente para responder este
                  mensaje.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function inputClasses(hasError: boolean) {
  return `w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 dark:bg-black/20 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 border ${hasError ? "border-red-500" : "border-slate-300 dark:border-white/10 focus:border-indigo-500"} outline-none transition focus:ring-2 focus:ring-indigo-500/15`;
}

function FormField({
  id,
  label,
  error,
  icon,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  icon: typeof faUser;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-2">
        {label} <span className="text-indigo-500">*</span>
      </label>
      <div className="relative">
        <FontAwesomeIcon
          icon={icon}
          className="absolute left-3.5 top-3.5 text-slate-400"
        />
        {children}
      </div>
      {error && (
        <p className="text-red-600 dark:text-red-400 text-sm mt-1.5">{error}</p>
      )}
    </div>
  );
}

function ContactLink({
  icon,
  label,
  value,
  href,
  external,
  download,
  children,
}: {
  icon: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  download?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 p-4 flex items-center gap-3 shadow-sm">
      <span
        className="w-10 h-10 shrink-0 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download}
          className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition break-all"
        >
          {value}
        </a>
      </div>
      {children}
    </div>
  );
}
