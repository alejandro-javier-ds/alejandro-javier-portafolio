"use client";

import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { ShieldAlert, AlertTriangle } from "lucide-react";

function ErrorLogSimulator() {
  const [logs, setLogs] = useState<string[]>([]);
  const baseLogs = [
    "[FATAL] Integrity constraint violation: FK_Sales_DimDate",
    "[ERROR] Orphaned record detected in FactOrders",
    "[WARN] Anomaly threshold exceeded in ingestion pipeline",
    "[FATAL] Null reference in dimensional model join",
    "[ERROR] Data mismatch: source schema updated unexpectedly"
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLogs((prev) => {
        const newLog = `${new Date().toISOString().split('T')[1].slice(0,-1)} - ${baseLogs[index % baseLogs.length]}`;
        const updated = [...prev, newLog];
        return updated.slice(-3); 
      });
      index++;
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-background/50 border border-red-500/20 rounded-lg p-3 font-mono text-[10px] sm:text-xs text-red-500/70 overflow-hidden h-24 relative mt-6">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-gradient-to-b from-background via-transparent to-background/80" />
      <div className="flex flex-col gap-1 z-10 relative">
        {logs.map((log, i) => (
          <motion.div
            key={`${log}-${i}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="truncate"
          >
            {log}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectChallenge() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section id="reto" className="py-5 px-8 md:px-16 max-w-5xl mx-auto relative z-10 transition-colors scroll-mt-15 w-full">
      <motion.div 
        variants={containerVariants}
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, amount: 0.2 }}
        className="bg-red-500/[0.02] dark:bg-red-500/[0.05] border border-red-500/10 p-8 md:p-12 rounded-[2rem] relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50 group-hover:bg-red-500 transition-colors duration-500" />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 relative z-10">
          
          <motion.div variants={itemVariants} className="md:col-span-4 flex flex-col gap-4">
            <div className="w-14 h-14 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-2 relative">
               <motion.div 
                 animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                 transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute inset-0 bg-red-500/20 rounded-xl"
               />
              <ShieldAlert size={28} className="text-red-500 relative z-10" />
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest text-red-500/70 mb-1">INCIDENT REPORT</p>
              <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-foreground">
                El Reto de Negocio
              </h3>
            </div>
            
            <ErrorLogSimulator />
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-8 flex flex-col gap-6 pt-2">
            
            <div className="flex items-start gap-3">
              <AlertTriangle size={18} className="text-orange-500 mt-1 shrink-0" />
              <p className="text-lg md:text-xl font-medium leading-relaxed text-foreground text-justify">
                Fallas críticas en la canalización de ingesta permitían la propagación de registros anómalos directamente al <span className="font-mono text-sm bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded border border-orange-500/20">modelo dimensional</span>. Esta infiltración sistemática degradaba activamente la integridad referencial de la base de datos, viciando la fiabilidad general de la arquitectura de datos estratégica.
              </p>
            </div>
            
            <div className="w-full h-[1px] bg-gradient-to-r from-red-500/20 to-transparent my-2" />

            <p className="text-base md:text-lg text-foreground/70 leading-relaxed text-justify border-l border-red-500/20 pl-4 ml-2">
              El impacto en el negocio era inmediato: parálisis gerencial debido a KPIs inconsistentes y una pérdida masiva de eficiencia operativa, quemando cientos de horas mensuales en reconciliación manual reactiva. El sistema requería un motor de gobernanza automatizado que aislara la <span className="font-semibold text-red-500">"data basura"</span> antes de contaminar la única fuente de verdad.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}