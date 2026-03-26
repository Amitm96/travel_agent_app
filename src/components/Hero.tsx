import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video with Zoom and Parallax */}
      <motion.div 
        style={{ y: y1, scale, opacity }}
        className="absolute inset-0 z-0"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
          poster="https://picsum.photos/seed/travel/1920/1080"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-traveling-on-a-mountain-road-40003-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black"></div>
      </motion.div>

      {/* Content with Mouse Parallax */}
      <motion.div 
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center space-x-3 mb-6"
        >
          <div className="h-[1px] w-12 bg-cyan-500/50"></div>
          <span className="text-cyan-400 font-mono text-sm tracking-[0.3em] uppercase">
            Beyond the Horizon
          </span>
          <div className="h-[1px] w-12 bg-cyan-500/50"></div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter text-white mb-6 sm:mb-8 leading-tight xs:leading-tight sm:leading-none"
        >
          FUTURA <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-500">TRAVELS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-10 max-w-2xl mx-auto font-light leading-relaxed px-2"
        >
          Experience the next generation of travel. We curate high-tech, immersive expeditions to the most breathtaking corners of our planet.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col xs:flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 w-full px-3 sm:px-0"
        >
          <button
            onClick={() => document.getElementById('upcoming')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full xs:w-auto group relative px-6 xs:px-8 py-3 xs:py-4 bg-cyan-500 text-black text-sm xs:text-base font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10 flex items-center justify-center xs:justify-start space-x-2">
              <span>EXPLORE TOURS</span>
              <Globe className="w-4 xs:w-5 h-4 xs:h-5 group-hover:rotate-12 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
          </button>

          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full xs:w-auto px-6 xs:px-8 py-3 xs:py-4 border border-white/20 text-white text-sm xs:text-base font-bold rounded-full hover:bg-white/10 transition-all hover:border-white/40"
          >
            OUR MISSION
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-gray-400"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-mono">Initiate Descent</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6 text-cyan-500" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
