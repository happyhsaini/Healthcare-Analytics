import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-white dark:bg-[#0a0a0f] flex items-center justify-center"
        >
          <div className="text-center">
            {/* Animated Heart Logo */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative mb-8"
            >
              <div className="absolute inset-0 bg-[#ff4d4d] blur-3xl opacity-50 rounded-full"></div>
              <Heart className="w-20 h-20 text-[#ff4d4d] fill-[#ff4d4d] relative z-10 mx-auto" />
            </motion.div>

            {/* Brand Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold bg-gradient-to-r from-[#ff4d4d] to-[#ff6b6b] bg-clip-text text-transparent mb-4"
            >
              Heart Disease Intelligence
            </motion.h1>

            {/* Loading Bar */}
            <div className="w-64 h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-[#ff4d4d] to-[#ff6b6b]"
              />
            </div>

            {/* Loading Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-gray-600 dark:text-gray-400"
            >
              Initializing AI Healthcare Platform...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
