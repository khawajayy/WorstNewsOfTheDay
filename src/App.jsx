import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import DoomMeter from './components/DoomMeter';
import NewsCard from './components/NewsCard';
import ZenMode from './components/ZenMode';
import { fetchWorstNews } from './api';

function App() {
  const [news, setNews] = useState([]);
  const [progress, setProgress] = useState(0);
  const [zenMode, setZenMode] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetchWorstNews().then(data => setNews(data));
  }, []);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const totalScroll = scrollHeight - clientHeight;
      const currentProgress = totalScroll > 0 ? (scrollTop / totalScroll) * 100 : 0;
      setProgress(currentProgress);
    }
  };

  const handleDismiss = (id) => {
    setNews(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="bg-void min-h-screen font-sans text-offwhite overflow-hidden relative">
      <Header />
      <DoomMeter progress={progress} />
      <ZenMode isActive={zenMode} onComplete={() => setZenMode(false)} />

      {/* Main scrollable area */}
      <main 
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-screen w-full pt-[90px] pb-24 px-4 sm:px-8 overflow-y-auto snap-y snap-mandatory sm:snap-none sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:auto-rows-[450px]"
      >
        <AnimatePresence>
          {news.map((item, index) => {
            // Bento box style: make the first item span 2 columns on large screens
            const bentoClass = index === 0 ? 'md:col-span-2' : '';
            return (
              <div 
                key={item.id} 
                className={`snap-start h-[calc(100vh-150px)] sm:h-full flex flex-col justify-center py-4 sm:py-0 w-full ${bentoClass}`}
                style={{ perspective: 1000 }}
              >
                <NewsCard article={item} onDismiss={handleDismiss} />
              </div>
            );
          })}
        </AnimatePresence>

        {news.length === 0 && (
          <div className="flex items-center justify-center w-full h-full sm:col-span-full">
            <p className="text-offwhite/50 text-xl font-serif">You have survived the day's worst news.</p>
          </div>
        )}
      </main>

      {/* I've Had Enough Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={() => setZenMode(true)}
          className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full font-sans text-sm tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          I've Had Enough
        </button>
      </div>
    </div>
  );
}

export default App;
