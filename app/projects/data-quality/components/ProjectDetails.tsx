"use client";

import { motion, Variants } from "framer-motion";
import { ShieldCheck, Database, FileSearch, Scale, TerminalSquare } from "lucide-react";

export default function ProjectDetails() {
  const scrollViewport = { once: true, amount: 0.1 };

  const details = [
    {
      phase: "PHASE_01",
      script: "QUERY: portafolioDB.sql",
      title: "Validación de FK",
      icon: <ShieldCheck className="text-indigo-500" size={24} />,
      desc: "Rastreo profundo de registros en tablas de hechos que carecen de una correspondencia válida en dimensiones (Orphan Records), asegurando la integridad del modelo estrella."
    },
    {
      phase: "PHASE_02",
      script: "EXEC: app.py",
      title: "Conexiones Seguras",
      icon: <Database className="text-indigo-500" size={24} />,
      desc: "Implementación de manejo de excepciones y protocolos de cierre de sesión para evitar bloqueos (deadlocks) en la base de datos de producción durante el escaneo."
    },
    {
      phase: "PHASE_03",
      script: "LOG: auditoria.csv",
      title: "Auditoría de Datos",
      icon: <FileSearch className="text-indigo-500" size={24} />,
      desc: "Generación de logs estructurados que permiten a los equipos de ingeniería ejecutar limpiezas proactivas, transformando el error en un activo accionable."
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section id="detalles" className="py-20 px-8 md:px-16 max-w-4xl mx-auto relative z-10 transition-colors scroll-mt-5 w-full">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={scrollViewport} 
        transition={{ duration: 0.6 }} 
        className="mb-16 text-left flex flex-col items-start"
      >
        <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-indigo-500 mb-2 flex items-center gap-2">
          <TerminalSquare size={14} /> Protocolo de Ejecución
        </h3>
        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest text-foreground">
          Detalles Arquitectónicos
        </h2>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
        className="relative pl-8 md:pl-12"
      >
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={scrollViewport}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-indigo-500/80 via-indigo-500/20 to-transparent rounded-full"
        />

        <div className="flex flex-col gap-12 relative z-10">
          {details.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="relative group"
            >
              <div className="absolute -left-[39px] md:-left-[55px] top-6 w-4 h-4 rounded-full bg-background border-2 border-indigo-500 flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
              </div>

              <div className="bg-background/40 dark:bg-background/20 backdrop-blur-md border border-border-theme hover:border-indigo-500/30 rounded-2xl p-8 transition-all duration-300 shadow-sm hover:shadow-[0_0_30px_rgba(99,102,241,0.05)] relative overflow-hidden">
                
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="text-[10px] font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase">
                          {item.phase}
                        </span>
                        <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded text-[9px] font-mono text-foreground/70 uppercase">
                          {item.script}
                        </span>
                      </div>
                      
                      <h4 className="text-lg font-bold text-foreground mb-3 uppercase tracking-wider">
                        {item.title}
                      </h4>
                      <p className="text-sm font-light text-foreground/80 leading-relaxed text-justify max-w-xl">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}