"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Terminal, ChevronRight, ChevronLeft, Activity } from "lucide-react";

export default function ProjectEvidence() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };
  
  const scrollViewport = { once: true, amount: 0.1 };

  const gallery = [
    {
      node: "PANDAS",
      type: "image",
      url: "/image/sentinel-code-audit.png",
      title: "Motor de Validación (Pandas Vectorizado)",
      bullets: [
        "Sustitución de iteraciones ineficientes (ciclos for) por máscaras booleanas.",
        "Detección de tipado nulo, control de rangos financieros (precios > 0) y validación sintáctica.",
        "Implementación de Expresiones Regulares (Regex) para garantizar el formato de correos."
      ]
    },
    {
      node: "SQL",
      type: "image",
      url: "/image/sentinel-sql-results.png",
      title: "Gobernanza y Aislamiento Físico",
      bullets: [
        "Separación física automatizada de registros íntegros y anómalos en SQL Server.",
        "Protección absoluta de la tabla de hechos original (Single Source of Truth).",
        "Facilitación de tareas de Data Quality aislando los errores en una 'Cuarentena' auditable."
      ]
    },
    {
      node: "BI",
      type: "image",
      url: "/image/sentinel-dashboard-bi.png",
      title: "Observabilidad y BI Readiness",
      bullets: [
        "Traducción de logs técnicos a KPIs de negocio mediante Streamlit y Plotly.",
        "Gráfico de dona interactivo (Distribución de Salud) para evaluar la confiabilidad de la BD.",
        "Centro de extracción directa (Lotes CSV) para auditorías externas sin tocar el servidor."
      ]
    },
    {
      node: "ETL",
      type: "image",
      url: "/image/sentinel-etl-workflow.png",
      title: "Automatización de Pipeline (SQLAlchemy)",
      bullets: [
        "Trazabilidad completa de la ejecución mediante logs estructurados en consola.",
        "Uso del ORM SQLAlchemy para escritura atómica masiva en el motor SQL.",
        "Recreación inteligente de tablas en cada ejecución sin duplicidad de datos."
      ]
    },
    {
      node: "DEMO",
      type: "video",
      url: "/video/the-sentinel-demo-fullhd.mp4",
      poster: "/image/sentinel-dashboard-bi.png",
      title: "Flujo de Integridad en Tiempo Real",
      bullets: [
        "Ingesta: Conexión segura vía pyodbc extrayendo 1,000 registros sucios.",
        "Auditoría: Procesamiento en memoria con Pandas detectando anomalías vectorizadas.",
        "Persistencia: Indexación automatizada de tablas (Cuarentena y Limpias) en SQL Server.",
        "Observabilidad: Interfaz en Streamlit para monitoreo de métricas por los stakeholders."
      ]
    }
  ];

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % gallery.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length);

  useEffect(() => {
    if (isHovered || gallery[currentIndex].type === "video") return;
    const timer = setTimeout(() => {
      nextSlide();
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, isHovered]);

  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    },
    exit: { opacity: 0, transition: { duration: 0.2 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  return (
    <section id="evidencia" className="pb-24 pt-10 w-full relative z-10 border-b border-border-theme overflow-hidden transition-colors scroll-mt-5">
      <motion.div initial="hidden" whileInView="visible" viewport={scrollViewport} variants={fadeUp} className="max-w-5xl mx-auto px-8 mb-12 text-left md:text-center flex flex-col md:items-center">
        <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-indigo-500 mb-2 flex items-center gap-2">
          <Terminal size={14} /> Evidencia Técnica
        </h3>
        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest text-foreground">
          Bóveda Forense
        </h2>
      </motion.div>

      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={scrollViewport} 
        variants={fadeUp} 
        className="max-w-5xl mx-auto px-6 relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="w-full aspect-video bg-background border border-indigo-500/20 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(99,102,241,0.05)] relative group transition-all duration-500 flex items-center justify-center">
          
          <div className="absolute inset-0 pointer-events-none z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-indigo-500/50" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-indigo-500/50" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-indigo-500/50" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-indigo-500/50" />
            <motion.div 
              animate={{ top: ["0%", "100%", "0%"] }} 
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }} 
              className="absolute left-0 right-0 w-full h-[1px] bg-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.6)]" 
            />
          </div>

          <div className="absolute top-6 right-6 z-30 bg-background/80 backdrop-blur-md border border-indigo-500/20 px-3 py-2 rounded flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="flex items-center gap-2 text-[9px] font-mono tracking-widest text-indigo-400 uppercase">
              <Activity size={10} className="animate-pulse" />
              <span>SYS_STATUS: {gallery[currentIndex].type === "video" ? "LIVE_FEED" : "AUDIT_MODE"}</span>
            </div>
            <div className="text-[8px] font-mono text-foreground/50 uppercase tracking-widest pl-4">
              NODE: {gallery[currentIndex].node}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full bg-black flex items-center justify-center"
            >
              {gallery[currentIndex].type === "video" ? (
                <video
                  src={gallery[currentIndex].url}
                  poster={gallery[currentIndex].poster}
                  controls
                  autoPlay
                  muted
                  preload="metadata"
                  onEnded={() => {
                    setTimeout(() => {
                      nextSlide();
                    }, 3000);
                  }}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />
              ) : (
                <img
                  src={gallery[currentIndex].url}
                  alt={gallery[currentIndex].title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                />
              )}
            </motion.div>
          </AnimatePresence>

          <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/80 hover:bg-indigo-600 text-indigo-500 hover:text-white border border-indigo-500/20 rounded-full backdrop-blur-md transition-all z-40 opacity-0 group-hover:opacity-100">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/80 hover:bg-indigo-600 text-indigo-500 hover:text-white border border-indigo-500/20 rounded-full backdrop-blur-md transition-all z-40 opacity-0 group-hover:opacity-100">
            <ChevronRight size={20} />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center z-40 bg-background/90 px-6 py-2.5 rounded-full backdrop-blur-md border border-indigo-500/20 shadow-lg">
            {gallery.map((item, idx) => (
              <div key={idx} className="flex items-center">
                <button 
                  onClick={() => setCurrentIndex(idx)}
                  className={`text-[9px] font-mono tracking-widest uppercase transition-all duration-300 px-2 py-1 rounded ${
                    currentIndex === idx 
                    ? "bg-indigo-500/20 text-indigo-400 font-bold" 
                    : "text-foreground/40 hover:text-foreground/80"
                  }`}
                >
                  {item.node}
                </button>
                {idx < gallery.length - 1 && (
                  <div className={`w-4 h-[1px] mx-1 transition-colors duration-500 ${currentIndex >= idx + 1 ? "bg-indigo-500" : "bg-border-theme"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-indigo-500/[0.02] border border-indigo-500/20 rounded-xl p-6 md:p-8 mx-auto relative overflow-hidden transition-colors min-h-[180px] group/terminal">
          <div className="absolute left-0 top-0 w-1 h-full bg-indigo-500/30 group-hover/terminal:bg-indigo-500 transition-colors duration-500" />
          
          <div className="flex items-start gap-4">
            <Terminal size={20} className="text-indigo-500 mt-1 shrink-0 opacity-70" />
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentIndex}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={listVariants}
                className="flex-1"
              >
                <motion.h4 variants={itemVariants} className="text-sm md:text-base font-mono font-bold text-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
                  <span className="text-indigo-500/50">~</span> {gallery[currentIndex].title}
                </motion.h4>
                
                <ul className="space-y-3">
                  {gallery[currentIndex].bullets.map((bullet, idx) => (
                    <motion.li key={idx} variants={itemVariants} className="text-sm font-mono text-foreground/80 leading-relaxed flex gap-3 text-left">
                      <span className="text-indigo-500 shrink-0 select-none">[SYS_LOG] &gt;</span> 
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}