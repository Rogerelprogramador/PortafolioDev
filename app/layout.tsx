import type { Metadata } from "next";
import Script from "next/script";
import Navbar from "./components/Navbar";
import "./globals.css";
export const metadata: Metadata = {
  title: "Roger Bilbao | Data & Automation Developer · BI Analyst",
  description:
    "Portafolio de Roger Bilbao: Business Intelligence, Power BI, Microsoft Fabric, AppSheet, Google Apps Script y desarrollo de soluciones empresariales.",
  icons: {
    icon: "/Favicon.ico",
    shortcut: "/Favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light"}catch(e){}})();`}
        </Script>
      </head>
      <body className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 antialiased">
        {/* Fondo estilo glow */}

        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-3xl -top-40 -left-40 animate-pulse"></div>

          <div className="absolute w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl top-40 right-0 animate-pulse"></div>

          <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl bottom-0 left-1/3 animate-pulse"></div>
        </div>

        <Navbar />

        <main className="pt-20 px-5 sm:px-6 max-w-7xl mx-auto">{children}</main>

        <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 py-8 text-sm text-slate-500">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="font-medium text-slate-700 dark:text-slate-300">
                Roger Bilbao Quiroz
              </p>
              <p>Data & Automation Developer · BI Analyst</p>
            </div>
            <div className="flex items-center gap-5">
              <a
                href="mailto:rogerbilbaoquiroz@gmail.com"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                Correo
              </a>
              <a
                href="https://linkedin.com/in/rogerbilbaois"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                LinkedIn
              </a>
              <span>© {new Date().getFullYear()}</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
