import { motion } from 'motion/react';

export function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-xl w-3/4"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-full"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-5/6"></div>
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
        <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
        <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
      </div>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl flex items-center justify-center"
    >
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-600 border-t-[#ff4d4d] rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-500 dark:text-gray-400">Loading chart...</p>
      </div>
    </motion.div>
  );
}
