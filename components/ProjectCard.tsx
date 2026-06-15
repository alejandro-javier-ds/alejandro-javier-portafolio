import { motion } from "framer-motion";
import { Database, TrendingUp, ScanEye, MessageSquareWarning, Bot, LineChart } from "lucide-react";
import { ProjectData } from "../data/projects";

const iconMap: Record<string, React.ElementType> = {
  Database,
  TrendingUp,
  ScanEye,
  MessageSquareWarning,
  Bot,
  LineChart
};

interface ProjectCardProps {
  project: ProjectData;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const Icon = iconMap[project.iconName] || Database;

  return (
    <motion.div
      layoutId={`card-${project.id}`}
      onClick={onClick}
      whileHover={{ y: -8 }}
      className={`group flex flex-col rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden hover:bg-white/[0.02] transition-all duration-300 cursor-pointer ${project.glow}`}
    >
      <motion.div 
        layoutId={`header-${project.id}`}
        className={`h-40 w-full bg-gradient-to-b ${project.gradient} relative flex items-center justify-center border-b border-white/5`}
      >
        <div className="opacity-50 group-hover:opacity-100 transition-opacity duration-500 scale-150 group-hover:scale-110">
           <Icon size={32} className="text-white drop-shadow-lg" />
        </div>
      </motion.div>

      <div className="p-6 flex flex-col flex-grow pointer-events-none">
        <motion.div layoutId={`title-container-${project.id}`} className="flex justify-between items-start mb-3">
          <motion.h3 layoutId={`title-${project.id}`} className="text-xl font-bold text-gray-100">
            {project.title}
          </motion.h3>
        </motion.div>
        
        <motion.p layoutId={`desc-${project.id}`} className="text-sm text-gray-400 mb-6 leading-relaxed flex-grow">
          {project.shortDescription}
        </motion.p>

        <motion.div layoutId={`stack-${project.id}`} className="flex flex-wrap gap-2 mt-auto">
          {project.stack.map((tech) => (
            <span key={tech} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}