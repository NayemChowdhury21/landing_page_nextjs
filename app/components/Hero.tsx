"use client";

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id='home' className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 
                       bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 
                       dark:from-blue-900 dark:via-blue-800 dark:to-black">
      
      {/* Floating Circles */}
      <motion.div
        className="absolute w-40 h-40 bg-white/10 rounded-full top-1/4 left-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute w-32 h-32 bg-white/10 rounded-full bottom-1/4 right-20"
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      {/* Content */}
      <div className="text-center text-white px-6">
        <motion.h1
          className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent 
                     bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500 drop-shadow-lg"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          Build Modern Landing Pages
        </motion.h1>

        <p className="mt-4 text-lg md:text-xl opacity-90">
          Fully responsive, high-conversion Business-ready landing pages.
        </p>

        <a
          href="#contact"
          className="mt-8 inline-block px-10 py-4 bg-white text-purple-700 font-bold rounded-full shadow-xl hover:scale-110 transition hover:shadow-yellow-500/50"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
};

export default Hero;