'use client';

import { motion } from 'framer-motion';

const CallToAction = () => {
  return (
    <div className="z-20 w-full lg:max-w-md lg:justify-self-end flex flex-col justify-end lg:items-start text-left">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mb-8"
      >
        <button className="px-6 py-2 rounded-full border border-white/40 hover:bg-white/10 transition-colors text-sm font-medium">
          Enter the Question &rarr;
        </button>
      </motion.div>

      <div className="space-y-4 text-white/70 text-sm leading-relaxed w-full">
        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          This is not search.<br />
          This is structured curiosity.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          A calm space to explore ideas, uncover patterns,<br />
          and think with clarity.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          Less noise. More signal.
        </motion.p>
      </div>
    </div>
  );
};

export default CallToAction;
