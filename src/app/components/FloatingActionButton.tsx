import { motion } from 'motion/react';
import { Activity, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

export function FloatingActionButton() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPrediction = () => {
    const element = document.getElementById('prediction');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 flex flex-col gap-3 sm:gap-4">
      {/* Quick Predict Button */}
      <motion.button
        onClick={scrollToPrediction}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="group relative"
        aria-label="Quick predict"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-[#ff4d4d] rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>
        
        {/* Button */}
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#ff4d4d] to-[#ff6b6b] rounded-full shadow-2xl flex items-center justify-center">
          <Activity className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        </div>

        {/* Tooltip */}
        <div className="hidden sm:block absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Quick Predict
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-gray-900 dark:border-l-white"></div>
        </div>
      </motion.button>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          onClick={scrollToTop}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="group relative"
          aria-label="Scroll to top"
        >
          {/* Button */}
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-gray-200 dark:border-white/20 rounded-full shadow-xl flex items-center justify-center hover:bg-white dark:hover:bg-white/20 transition-colors">
            <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 dark:text-white" />
          </div>

          {/* Tooltip */}
          <div className="hidden sm:block absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Back to Top
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-gray-900 dark:border-l-white"></div>
          </div>
        </motion.button>
      )}
    </div>
  );
}