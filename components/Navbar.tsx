"use client";

import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "INICIO", path: "#inicio" },
    { name: "SOBRE MÍ", path: "#sobre-mi" },
    { name: "EDUCACIÓN", path: "#educacion" },
    { name: "EXPERIENCIA", path: "#experiencia" },
    { name: "HABILIDADES", path: "#habilidades" },
    { name: "PORTAFOLIO", path: "#portafolio" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, path: string) => {
    e.preventDefault();
    const targetId = path.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (pathname && pathname.startsWith("/proyectos")) {
    return null; 
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-lg border-b border-black/5 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a 
          href="#inicio" 
          onClick={(e) => handleScroll(e, "#inicio")}
          className="text-2xl font-bold tracking-tighter text-foreground transition-colors duration-400"
        >
          AJ<span className="text-primary-theme">.</span>
        </a>

        {/* Links */}
        <div className="hidden lg:flex gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={(e) => handleScroll(e, link.path)}
              className="text-xs font-semibold tracking-[0.2em] transition-colors duration-400 text-foreground hover:text-primary-theme"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Botón Contactar - AHORA CON handleScroll */}
        <a
          href="#contacto"
          onClick={(e) => handleScroll(e, "#contacto")}
          className="px-6 py-2 rounded-full text-sm font-semibold border border-foreground text-foreground hover:bg-primary-theme hover:border-primary-theme hover:text-white transition-all duration-400"
        >
          Contactar
        </a>
      </div>
    </nav>
  );
}