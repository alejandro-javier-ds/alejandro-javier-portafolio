"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { 
  Sun, Moon, Menu, X, Home, User, 
  GraduationCap, Briefcase, Code2, FolderOpen 
} from "lucide-react";

export default function ProjectNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("inicio");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const PORTAL_LINKS = [
    { name: "INICIO", href: "/", icon: Home },
    { name: "SOBRE MÍ", href: "/#sobre-mi", icon: User },
    { name: "EDUCACIÓN", href: "/#educacion", icon: GraduationCap },
    { name: "EXPERIENCIA", href: "/#experiencia", icon: Briefcase },
    { name: "HABILIDADES", href: "/#habilidades", icon: Code2 },
    { name: "PORTAFOLIO", href: "/#portafolio", icon: FolderOpen },
  ];

  const LOCAL_LINKS = [
    { name: "HERO", href: "#inicio" },
    { name: "RETO", href: "#reto" },
    { name: "MOTOR", href: "#motor-interno" },
    { name: "DETALLES", href: "#detalles" },
    { name: "EVIDENCIA", href: "#evidencia" },
    { name: "ROI", href: "#impacto" },
  ];

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) setIsDark(true);
    else setIsDark(false);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = LOCAL_LINKS.map(link => link.href.replace("#", ""));
      let current = "";
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
            break;
          }
        }
      }
      
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection, LOCAL_LINKS]);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark(!isDark);
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, path: string) => {
    e.preventDefault();
    const targetId = path.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 px-4 pointer-events-none">
      <nav 
        className={`pointer-events-auto transition-all duration-500 relative flex items-center gap-2 md:gap-6 rounded-full px-4 py-2.5 ${
          isScrolled 
            ? "bg-background/80 backdrop-blur-xl border border-indigo-500/20 shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_40px_rgba(99,102,241,0.05)]" 
            : "bg-background/40 backdrop-blur-md border border-border-theme"
        }`}
      >
        <Link href="/" className="text-xl font-black tracking-tighter text-foreground ml-2">
          AJ<span className="text-indigo-500">.</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1 mx-4 bg-foreground/5 p-1 rounded-full">
          {LOCAL_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className={`relative px-4 py-1.5 rounded-full text-[9px] font-bold tracking-[0.2em] transition-all duration-300 ${
                  isActive 
                    ? "text-white" 
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-indigo-600 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center text-foreground/70 hover:bg-foreground/10 transition-colors"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="pl-3 pr-2 py-1.5 rounded-full text-[10px] font-bold tracking-widest border border-indigo-500/30 text-indigo-500 hover:bg-indigo-500 hover:text-white transition-all duration-300 flex items-center gap-1.5"
            >
              PORTAL
              <div className="bg-indigo-500/10 rounded-full p-0.5">
                {isMenuOpen ? <X size={12} /> : <Menu size={12} />}
              </div>
            </button>

            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="absolute right-0 top-12 w-56 bg-card-theme border border-border-theme rounded-2xl shadow-2xl overflow-hidden flex flex-col p-2"
                >
                  <div className="px-4 py-3 border-b border-border-theme/50 mb-2">
                    <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-foreground/40">
                      Navegación Global
                    </p>
                  </div>
                  
                  {PORTAL_LINKS.map((link, idx) => (
                    <Link
                      key={idx}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[10px] font-bold text-foreground hover:text-indigo-600 hover:bg-indigo-500/5 rounded-xl transition-all tracking-widest uppercase"
                    >
                      <link.icon size={14} className="opacity-50" />
                      {link.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500 origin-left rounded-b-full opacity-50"
          style={{ scaleX }}
        />
      </nav>
    </div>
  );
}