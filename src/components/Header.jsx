import React from 'react';
import { CloudLightning } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-40 bg-void/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <CloudLightning className="w-8 h-8 text-offwhite opacity-90" />
        <h1 className="font-serif text-2xl tracking-wide font-bold">The Elegant Void</h1>
      </div>
      <div className="text-sm font-sans text-offwhite/60 tracking-widest uppercase hidden sm:block">
        Curated Despair
      </div>
    </header>
  );
}
