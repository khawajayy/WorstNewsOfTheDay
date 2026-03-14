import React from 'react';
import { motion } from 'framer-motion';

export default function DoomMeter({ progress }) {
  // progress from 0 to 100
  return (
    <div className="fixed top-[73px] left-0 w-full h-1 z-50 bg-white/5">
      <motion.div
        className="h-full"
        initial={{ width: 0, backgroundColor: '#6b7280' }}
        animate={{ 
          width: `${progress}%`,
          backgroundColor: progress >= 100 ? '#ff3b00' : progress > 50 ? '#f97316' : '#9ca3af'
        }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
    </div>
  );
}
