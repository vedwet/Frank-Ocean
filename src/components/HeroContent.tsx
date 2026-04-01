'use client';

import { motion } from 'framer-motion';

const HeroContent = () => {
  return (
    <div className="z-20 w-full mb-8 lg:mb-0">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-5xl md:text-6xl lg:text-7xl font-sans tracking-tight mb-2"
      >
        Ask Better. Think Deeper.
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-xl md:text-3xl text-white/70 font-light tracking-wide"
      >
        Not everything begins with an answer.<br />
        Some things begin with the right question.
      </motion.p>
    </div>
  );
};

export default HeroContent;
