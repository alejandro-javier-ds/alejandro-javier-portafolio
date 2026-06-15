export interface ProjectGalleryItem {
  url: string;
  caption: string;
}

export interface BusinessImpact {
  statusQuo: string[];
  solution: string[];
}

export interface CaseStudy {
  problem: string;
}

export interface ProjectData {
  id: string;
  title: string;
  slug: string;
  role: string;
  shortDescription: string;
  technicalExplanation: string;
  stack: string[];
  githubUrl: string;
  gallery: ProjectGalleryItem[];
  caseStudy: CaseStudy;
  businessImpact: BusinessImpact;
  iconName: string;
  glow: string;
  gradient: string;
}

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: "01",
    title: "The Sentinel",
    slug: "the-sentinel",
    role: "Data Health & Telemetry",
    shortDescription: "Sistema automatizado de telemetría y validación de integridad para bases de datos relacionales en entornos de alta disponibilidad.",
    technicalExplanation: "Pipeline desarrollado en Python que orquesta la validación de tipos, detección de anomalías y consistencia referencial en SQL Server. Utiliza un motor de reglas inyectables para escalar las validaciones sin modificar el core del negocio.",
    stack: ["Python", "SQL Server", "Pandas", "Logging"],
    githubUrl: "https://github.com/alejandro-javier-ds/Analisis-Integridad-SQL",
    gallery: [
      { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070", caption: "Dashboard de monitoreo de integridad" },
      { url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070", caption: "Logs de ejecución del pipeline" }
    ],
    caseStudy: { problem: "Las bases de datos transaccionales sufrían de degradación silenciosa por registros huérfanos y tipos de datos inconsistentes." },
    businessImpact: {
      statusQuo: ["15% de reportes BI con discrepancias", "Auditorías manuales de 12 horas semanales"],
      solution: ["Detección de anomalías en tiempo real", "Reducción del tiempo de auditoría a 0 horas"]
    },
    iconName: "Database",
    glow: "hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
    gradient: "from-emerald-900/40 to-transparent"
  },
  {
    id: "02",
    title: "Predictor IA de Ventas",
    slug: "predictor-ventas",
    role: "Machine Learning",
    shortDescription: "Modelo de forecasting para predecir el volumen de ventas utilizando algoritmos de aprendizaje supervisado.",
    technicalExplanation: "Implementación de modelos ensemble para capturar patrones estacionales y tendencias en datos históricos de ventas comerciales.",
    stack: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
    githubUrl: "https://github.com/alejandro-javier-ds/Forecaster-IA-Ventas",
    gallery: [
      { url: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=2070", caption: "Gráfica de predicción vs valores reales" },
      { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070", caption: "Matriz de correlación de variables" }
    ],
    caseStudy: { problem: "Falta de visibilidad sobre la demanda futura provocaba quiebres de stock y sobrecostos de almacenamiento." },
    businessImpact: {
      statusQuo: ["Inexactitud del 30% en proyecciones manuales", "Pérdida de ventas por falta de inventario"],
      solution: ["Mejora del 85% en la precisión del forecast", "Optimización de la cadena de suministro"]
    },
    iconName: "TrendingUp",
    glow: "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
    gradient: "from-blue-900/40 to-transparent"
  },
  {
    id: "03",
    title: "Vision Scanner AI",
    slug: "reconocedor-visual",
    role: "Computer Vision",
    shortDescription: "Sistema de visión computacional para detección y clasificación de objetos en tiempo real mediante redes neuronales convolucionales.",
    technicalExplanation: "Arquitectura basada en YOLOv8 procesando streams de video. Se optimizó el pipeline de inferencia utilizando OpenCV para garantizar un procesamiento a 60 FPS en hardware estándar.",
    stack: ["Python", "OpenCV", "YOLO", "Deep Learning"],
    githubUrl: "https://github.com/alejandro-javier-ds/Vision-Scanner-AI",
    gallery: [
      { url: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070", caption: "Bounding boxes en tiempo real" },
      { url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070", caption: "Arquitectura de la red neuronal" }
    ],
    caseStudy: { problem: "Procesos de inspección visual manual lentos, propensos a errores humanos y cuellos de botella." },
    businessImpact: {
      statusQuo: ["Velocidad de inspección de 5 unidades/minuto", "Tasa de error humano del 4%"],
      solution: ["Inspección automatizada de 120 unidades/minuto", "Precisión de detección del 99.2%"]
    },
    iconName: "ScanEye",
    glow: "hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
    gradient: "from-purple-900/40 to-transparent"
  },
  {
    id: "04",
    title: "Analista NLP",
    slug: "analista-sentimientos",
    role: "Natural Language Processing",
    shortDescription: "Motor de análisis de sentimientos que procesa texto no estructurado para clasificar la polaridad de las opiniones de usuarios.",
    technicalExplanation: "Despliegue de modelos de lenguaje Transformers pre-entrenados, afinados (fine-tuning) para comprender jerga específica y sarcasmo en comentarios de texto masivo.",
    stack: ["Python", "Transformers", "NLP", "Pandas"],
    githubUrl: "https://github.com/alejandro-javier-ds/Sentiment-Analyzer-AI",
    gallery: [
      { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070", caption: "Dashboard de polaridad de opiniones" },
      { url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070", caption: "Tokenización de texto crudo" }
    ],
    caseStudy: { problem: "Incapacidad para procesar miles de comentarios de clientes manualmente para medir la satisfacción de marca." },
    businessImpact: {
      statusQuo: ["Análisis muestral del 5% del feedback total", "Tiempo de respuesta de 3 días"],
      solution: ["Clasificación del 100% de los comentarios", "Reportes de sentimiento en tiempo real"]
    },
    iconName: "MessageSquareWarning",
    glow: "hover:border-yellow-500/50 hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]",
    gradient: "from-yellow-900/40 to-transparent"
  },
  {
    id: "05",
    title: "RPA Automator",
    slug: "bot-rpa",
    role: "Web Scraping & SQL",
    shortDescription: "Bot de Automatización Robótica de Procesos para la extracción masiva de datos web y persistencia en bases de datos relacionales.",
    technicalExplanation: "Script orquestado con Selenium para navegar portales web dinámicos, extraer KPIs y ejecutar procedimientos almacenados para la inserción limpia en SQL Server.",
    stack: ["Python", "Selenium", "RPA", "SQL Server"],
    githubUrl: "https://github.com/alejandro-javier-ds/RPA-Task-Automator",
    gallery: [
      { url: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=2128", caption: "Ejecución del crawler en background" },
      { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070", caption: "Tablas transaccionales actualizadas" }
    ],
    caseStudy: { problem: "Ingreso manual de datos desde portales de proveedores consumía demasiadas horas hombre operativas." },
    businessImpact: {
      statusQuo: ["20 horas semanales de data entry manual", "Errores tipográficos en la digitación"],
      solution: ["Extracción automática en 15 minutos", "Datos 100% fiables sin intervención humana"]
    },
    iconName: "Bot",
    glow: "hover:border-rose-500/50 hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]",
    gradient: "from-rose-900/40 to-transparent"
  },
  {
    id: "06",
    title: "Simulador Financiero",
    slug: "simulador-financiero",
    role: "Análisis Financiero",
    shortDescription: "Herramienta analítica interactiva para modelar múltiples escenarios financieros y evaluar riesgos de inversión.",
    technicalExplanation: "Desarrollo de una interfaz en Streamlit conectada a un motor de cálculo en Pandas que permite simular proyecciones de ROI y curvas de amortización mediante el método de Monte Carlo.",
    stack: ["Python", "Streamlit", "Pandas", "DataViz"],
    githubUrl: "https://github.com/alejandro-javier-ds/Financial-Scenario-Sim",
    gallery: [
      { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070", caption: "Interfaz de simulación de escenarios" },
      { url: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=2070", caption: "Gráficos de proyección financiera" }
    ],
    caseStudy: { problem: "La planificación financiera se realizaba en hojas de cálculo estáticas que no permitían modelar la incertidumbre del mercado." },
    businessImpact: {
      statusQuo: ["Modelado unidimensional rígido", "Dificultad para presentar reportes ejecutivos"],
      solution: ["Simulación de miles de escenarios en segundos", "Dashboard interactivo para la toma de decisiones"]
    },
    iconName: "LineChart",
    glow: "hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
    gradient: "from-cyan-900/40 to-transparent"
  }
];