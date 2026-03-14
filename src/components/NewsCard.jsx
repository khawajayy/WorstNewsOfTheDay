import React from 'react';
import { motion } from 'framer-motion';
import { X, Share2, AlertTriangle, Skull, CloudRain } from 'lucide-react';

const sentimentConfig = {
  "Slightly Inconvenient": {
    glow: "shadow-[0_0_15px_rgba(217,119,6,0.3)]",
    icon: CloudRain,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  "Total Disaster": {
    glow: "shadow-[0_0_20px_rgba(234,88,12,0.4)]",
    icon: AlertTriangle,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  "Apocalyptic": {
    glow: "shadow-[0_0_30px_rgba(220,38,38,0.6)] animate-pulse",
    icon: Skull,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  }
};

export default function NewsCard({ article, onDismiss }) {
  const config = sentimentConfig[article.sentiment] || sentimentConfig["Slightly Inconvenient"];
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ 
        opacity: 0, 
        scale: 0.8, 
        rotateY: 90,
        filter: "blur(10px)"
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      style={{ transformPerspective: 1000 }}
      className={`glass-panel w-full sm:w-auto relative overflow-hidden flex flex-col ${config.glow}`}
    >
      <div className="h-48 w-full overflow-hidden shrink-0 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-void to-transparent z-10" />
        <img 
          src={article.image} 
          alt={article.headline} 
          className="w-full h-full object-cover filter grayscale opacity-70"
        />
        <div className={`absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md ${config.bgColor}`}>
          <Icon className={`w-4 h-4 ${config.color}`} />
          <span className={`text-xs font-sans font-semibold tracking-wider uppercase ${config.color}`}>
            {article.sentiment}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h2 className="font-serif text-2xl font-bold leading-tight text-offwhite drop-shadow-lg">
            {article.headline}
          </h2>
        </div>
        
        <p className="font-sans text-offwhite/80 text-sm leading-relaxed mb-6 flex-grow">
          {article.summary}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
          <div className="text-xs font-sans text-offwhite/50 tracking-widest uppercase">
            Source: {article.source}
          </div>
          <div className="flex items-center gap-2">
            <button 
              className="p-2 rounded-full hover:bg-white/10 transition-colors text-offwhite/70 hover:text-offwhite"
              title="Share the Misery"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onDismiss(article.id)}
              className="p-2 rounded-full hover:bg-red-500/20 transition-colors text-offwhite/70 hover:text-red-400"
              title="Dismiss"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
