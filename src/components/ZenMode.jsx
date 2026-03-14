import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ZenMode({ isActive, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    let timer;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (isActive && timeLeft === 0) {
      onComplete();
      setTimeLeft(60);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft, onComplete]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          key="zen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80")' }}
          />

          <div className="relative z-10 flex flex-col items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute w-64 h-64 rounded-full border border-white/30"
            />
            
            <h2 className="font-serif text-5xl text-offwhite tracking-widest mb-6">Breathe</h2>
            <p className="font-sans text-offwhite/70 text-xl uppercase tracking-[0.2em]">{timeLeft}s remaining</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
