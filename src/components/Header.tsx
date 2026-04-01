'use client';

import { motion } from 'framer-motion';
import { Hexagon } from 'lucide-react';

interface HeaderProps {
  activeBg: 'vg1' | 'vg2';
  onBgChange: (bg: 'vg1' | 'vg2') => void;
}

const Header = ({ activeBg, onBgChange }: HeaderProps) => {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute top-8 left-1/2 -translate-x-1/2 z-20"
    >
      <nav className="flex items-center space-x-6 px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-sm font-medium">
        <div className="mr-2 opacity-90">
          <Hexagon className="w-5 h-5 text-white" />
        </div>
        
        {/* Navigation Items with Video Background Triggers */}
        <button 
          onClick={() => onBgChange('vg1')}
          className={`transition-colors ${activeBg === 'vg1' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
        >
          VG 1 (Default)
        </button>
        
        <button 
          onClick={() => onBgChange('vg2')}
          className={`transition-colors ${activeBg === 'vg2' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
        >
          VG 2 (Transition)
        </button>

        <a href="#" className="hover:text-white/80 transition-colors hidden md:block">Pricing</a>
        <a href="#" className="hover:text-white/80 transition-colors hidden md:block">Research Feed</a>
      </nav>
    </motion.header>
  );
};

export default Header;
