"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionTemplate, animate, Variants } from "framer-motion";
import { Activity, ShieldCheck, Clock, TrendingUp } from "lucide-react";

function AnimatedCounter({ value, prefix = "", suffix = "", isString = false, stringVal = "" }: { value: number, prefix?: string, suffix?: string, isString?: boolean, stringVal?: string }) {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isString) return;
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v))
    });
    return controls.stop;
  }, [value, isString, count]);

  if (isString) {
    return (
      <motion.span initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, type: "spring" }}>
        {stringVal}
      </motion.span>
    );
  }

  return (
    <span>
      {prefix}{display}{suffix}
    </span>
  );
}

function SpotlightCard({ item, children }: { item: any, children: React.ReactNode }) {
  const boundingBox = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!boundingBox.current) return;
    const rect = boundingBox.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const getLightColor = (colorId: string) => {
    if (colorId === "indigo") return "rgba(99, 102, 241, 0.15)";
    if (colorId === "emerald") return "rgba(16, 185, 129, 0.15)";
    if (colorId === "blue") return "rgba(59, 130, 246, 0.15)";
    return "rgba(255, 255, 255, 0.05)";
  };

  return (
    <div
      ref={boundingBox}
      onMouseMove={handleMouseMove}
      className="group relative bg-card-theme border border-border-theme rounded-[2rem] p-8 flex flex-col gap-4 shadow-sm transition-all duration-500 overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${getLightColor(item.colorId)}, transparent 80%)`
        }}
      />
      
      <div className="absolute inset-0 z-0 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none flex items-center justify-center">
        {item.chart === "line" && (
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-indigo-500 stroke-[2] vector-non-scaling-stroke">
            <path d="M0 20 L20 40 L40 30 L60 80 L100 90" strokeDasharray="4 4" />
          </svg>
        )}
        {item.chart === "shield" && (
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-emerald-500 stroke-[2] vector-non-scaling-stroke">
            <circle cx="50" cy="50" r="40" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="25" />
          </svg>
        )}
        {item.chart === "pulse" && (
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-blue-500 stroke-[2] vector-non-scaling-stroke">
            <path d="M0 50 L30 50 L40 20 L60 80 L70 50 L100 50" />
          </svg>
        )}
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {children}
      </div>
    </div>
  );
}

export default function ProjectROI() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };
  
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const scrollViewport = { once: true, amount: 0.1 };

  const impactMetrics = [
    {
      icon: <Clock size={24} className="text-indigo-500" />,
      colorId: "indigo",
      title: "Eficiencia Operativa",
      val: 98,
      prefix: "-",
      suffix: "%",
      isString: false,
      description: "Reducción drástica en tiempos de auditoría y limpieza. Transición de horas de depuración manual reactiva a un flujo automatizado de minutos.",
      highlight: "De 4 horas a 2 minutos.",
      chart: "line",
      bars: [
        { label: "Proceso Manual", width: "100%", bg: "bg-red-500/20 text-red-500" },
        { label: "The Sentinel", width: "4%", bg: "bg-indigo-500 text-white" }
      ]
    },
    {
      icon: <ShieldCheck size={24} className="text-emerald-500" />,
      colorId: "emerald",
      title: "Integridad del Dato",
      val: 100,
      prefix: "",
      suffix: "%",
      isString: false,
      description: "Erradicación absoluta de llaves foráneas huérfanas y tipos de datos inválidos en el modelo dimensional. Protección total de la capa semántica.",
      highlight: "Cero infiltración de anomalías.",
      chart: "shield",
      bars: [
        { label: "Error Rate Antes", width: "15%", bg: "bg-orange-500/20 text-orange-500" },
        { label: "Error Rate Actual", width: "0%", bg: "bg-emerald-500 text-white" }
      ]
    },
    {
      icon: <TrendingUp size={24} className="text-blue-500" />,
      colorId: "blue",
      title: "Observabilidad BI",
      val: 0,
      stringVal: "24/7",
      isString: true,
      description: "Implementación de telemetría continua sobre la salud de la base de datos. Segmentación física auditable aislando la 'data basura'.",
      highlight: "Trazabilidad completa.",
      chart: "pulse",
      bars: []
    }
  ];

  return (
    <section id="impacto" className="pb-24 pt-8 px-6 md:px-16 max-w-5xl mx-auto relative z-10 transition-colors scroll-mt-3">
      <motion.div initial="hidden" whileInView="visible" viewport={scrollViewport} variants={fadeUp} className="flex flex-col items-center mb-16 text-center">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-4 relative overflow-hidden group">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-[2px] border-dashed border-indigo-500/30 rounded-2xl"
          />
          <Activity size={24} className="text-indigo-600 dark:text-indigo-400 relative z-10" />
        </div>
        <h3 className="text-[10px] font-mono tracking-[0.3em] uppercase text-indigo-500 mb-3 border border-indigo-500/20 px-3 py-1 rounded-full bg-indigo-500/5">
          Executive Summary
        </h3>
        <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-tight">
          Impacto directo en <span className="font-bold text-indigo-600 dark:text-indigo-400">Escalabilidad y Confianza</span>
        </h2>
      </motion.div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {impactMetrics.map((item, idx) => (
          <motion.div key={idx} variants={fadeUp} className="h-full">
            <SpotlightCard item={item}>
              <div className="w-12 h-12 rounded-xl bg-background border border-border-theme flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 mb-6 relative">
                {item.icon}
              </div>
              
              <div>
                <span className="text-5xl font-bold tracking-tighter text-foreground drop-shadow-sm">
                  <AnimatedCounter 
                    value={item.val} 
                    prefix={item.prefix} 
                    suffix={item.suffix} 
                    isString={item.isString} 
                    stringVal={item.stringVal} 
                  />
                </span>
              </div>
              
              <div className="flex flex-col gap-3 flex-grow mt-4">
                <h4 className="text-lg font-bold text-foreground tracking-wide">
                  {item.title}
                </h4>
                <p className="text-sm font-light text-foreground/70 leading-relaxed text-justify">
                  {item.description}
                </p>
                
                {item.bars && item.bars.length > 0 && (
                  <div className="flex flex-col gap-2 mt-4">
                    {item.bars.map((bar, bIdx) => (
                      <div key={bIdx} className="w-full bg-background border border-border-theme rounded-full h-5 relative overflow-hidden flex items-center">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: bar.width }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                          className={`absolute left-0 h-full ${bar.bg} ${bar.width === "0%" ? "border-r border-emerald-500/50" : ""}`}
                        />
                        <span className="relative z-10 text-[8px] font-mono font-bold uppercase tracking-widest pl-3 mix-blend-difference text-white/80">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-border-theme/50 flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${item.colorId === 'indigo' ? 'bg-indigo-500' : item.colorId === 'emerald' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                <p className={`text-[10px] font-mono font-bold uppercase tracking-widest ${item.colorId === 'indigo' ? 'text-indigo-600 dark:text-indigo-400' : item.colorId === 'emerald' ? 'text-emerald-600 dark:text-emerald-400' : 'text-blue-600 dark:text-blue-400'}`}>
                  {item.highlight}
                </p>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}