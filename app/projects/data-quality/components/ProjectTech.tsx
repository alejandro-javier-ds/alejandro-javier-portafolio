"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Cpu, Database, Binary, ShieldCheck, Terminal } from "lucide-react";

const TECH_DATA = {
  "PYTHON": {
    icon: <Terminal size={20} />,
    title: "Orquestador de Procesos",
    desc: "Actúa como el cerebro del sistema en 'main.py', coordinando la ejecución secuencial del generador de datos y los módulos de auditoría. Gestiona la lógica de negocio para determinar qué registros deben ser aislados antes de la carga final.",
    color: "indigo"
  },
  "T-SQL": {
    icon: <Database size={20} />,
    title: "Motor de Integridad",
    desc: "Ejecuta los 'Cross-Checks' definidos en 'portafolioDB.sql'. Utiliza consultas de conjuntos para validar la integridad referencial masiva, detectando registros huérfanos en la tabla Ventas que no existen en las dimensiones de Productos o Vendedores.",
    color: "blue"
  },
  "PYODBC": {
    icon: <Binary size={20} />,
    title: "Conectividad Segura",
    desc: "Maneja la capa de transporte de datos entre el entorno local y SQL Server. Implementado en 'app.py' para asegurar transacciones atómicas, garantizando que el commit de limpieza solo se realice si todos los filtros de validación son superados.",
    color: "cyan"
  },
  "PANDAS": {
    icon: <Binary size={20} />,
    title: "Limpieza Vectorizada",
    desc: "Procesa los DataFrames extraídos de SQL para aplicar filtros complejos. Utiliza expresiones regulares para validar formatos de correo electrónico y detecta duplicados lógicos, separando la 'data basura' hacia archivos de auditoría específicos.",
    color: "indigo"
  },
  "GOVERNANCE": {
    icon: <ShieldCheck size={20} />,
    title: "Protocolo de Calidad",
    desc: "Define las reglas de negocio estipuladas en el diseño del sistema. Establece los umbrales de tolerancia para errores y asegura que Power BI solo consuma datos validados, eliminando el 100% de los errores de duplicidad referencial.",
    color: "blue"
  }
};

export default function ProjectTech() {
  const [activeTab, setActiveTab] = useState<keyof typeof TECH_DATA>("PYTHON");

  return (
    <section id="motor-interno" className="py-24 px-8 md:px-16 max-w-5xl mx-auto relative z-10 border-b border-border-theme transition-colors scroll-mt-0 w-full overflow-hidden">
      
      <div className="absolute top-0 right-0 w-full h-[500px] pointer-events-none bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-indigo-900/5 via-transparent to-transparent" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 relative z-10">
        
        <div className="md:col-span-4 flex flex-col gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-2 relative group">
            <div className="absolute inset-0 bg-indigo-500/20 blur-md rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Cpu size={28} className="text-indigo-600 dark:text-indigo-400 relative z-10" />
          </div>
          <div>
            <p className="text-[10px] font-mono tracking-widest text-indigo-500/70 mb-1 uppercase italic">System Architecture</p>
            <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-foreground">
              Motor Interno
            </h3>
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col gap-8 pt-2">
          
          <div className="flex flex-col gap-6 relative">
            <div className="flex flex-wrap gap-3 relative z-10">
              {Object.keys(TECH_DATA).map((tech) => (
                <button
                  key={tech}
                  onClick={() => setActiveTab(tech as keyof typeof TECH_DATA)}
                  className={`px-5 py-2.5 rounded-lg text-[10px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 border ${
                    activeTab === tech 
                    ? "bg-indigo-600 text-white border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] scale-105" 
                    : "bg-background/80 text-foreground/60 border-indigo-500/10 hover:border-indigo-500/30"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${activeTab === tech ? "bg-white animate-pulse" : "bg-indigo-500/40"}`} />
                  {tech}
                </button>
              ))}
            </div>

            <div className="relative w-full h-[2px] bg-border-theme rounded-full overflow-hidden">
              <motion.div
                initial={false}
                animate={{ left: ["-10%", "110%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 w-[20%] h-full bg-indigo-500 shadow-[0_0_15px_#6366f1]"
              />
            </div>
          </div>
          
          <div className="min-h-[220px] bg-indigo-500/[0.02] dark:bg-indigo-500/[0.04] border border-indigo-500/10 p-8 rounded-2xl relative group overflow-hidden transition-all duration-500">
            <div className="absolute left-0 top-0 w-1 h-full bg-indigo-500 transition-colors duration-500" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="text-indigo-500">
                    {TECH_DATA[activeTab].icon}
                  </div>
                  <h4 className="text-sm font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400">
                    {TECH_DATA[activeTab].title}
                  </h4>
                </div>
                
                <p className="text-base md:text-lg font-light leading-relaxed text-foreground/90 text-justify">
                  {TECH_DATA[activeTab].desc}
                </p>
                
                <div className="mt-4 pt-4 border-t border-indigo-500/10 flex items-center gap-2">
                  <Code2 size={14} className="text-indigo-500/40" />
                  <span className="text-[10px] font-mono text-foreground/30 uppercase tracking-[0.2em]">
                    Verificado en repositorio: analysis-integridad-sql
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
        </div>

      </div>
    </section>
  );
}