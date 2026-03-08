import { motion } from 'motion/react';
import { Activity, TrendingUp, Users, Target } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-red-50/30 to-blue-50/30 dark:from-[#0a0a0f] dark:via-[#1a0a0f] dark:to-[#0a0a1f]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#ff4d4d] rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
          <div className="absolute -bottom-8 left-40 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      {/* ECG Line Animation */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <motion.path
            d="M0,200 L100,200 L120,150 L140,250 L160,100 L180,200 L1920,200"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="text-[#ff4d4d]"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff4d4d]/10 dark:bg-[#ff4d4d]/20 border border-[#ff4d4d]/30"
            >
              <Activity className="w-4 h-4 text-[#ff4d4d]" />
              <span className="text-sm font-medium text-[#ff4d4d]">AI-Powered Healthcare Analytics</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
              <span className="block bg-gradient-to-r from-gray-900 via-[#ff4d4d] to-gray-900 dark:from-white dark:via-[#ff4d4d] dark:to-white bg-clip-text text-transparent">
                Heart Disease
              </span>
              <span className="block mt-2 bg-gradient-to-r from-[#ff4d4d] to-[#ff6b6b] bg-clip-text text-transparent">
                Intelligence
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              AI-powered cardiovascular risk insights
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 77, 77, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('dashboard')}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#ff4d4d] to-[#ff6b6b] text-white rounded-2xl font-semibold shadow-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b6b] to-[#ff4d4d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative flex items-center gap-2">
                Launch Dashboard
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('insights')}
              className="px-8 py-4 bg-white/80 dark:bg-white/10 backdrop-blur-sm text-gray-900 dark:text-white rounded-2xl font-semibold border border-gray-200 dark:border-white/20 hover:border-[#ff4d4d] transition-all"
            >
              Explore Insights
            </motion.button>
          </motion.div>

          {/* Floating Glass Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-5xl mx-auto"
          >
            {[
              { icon: Users, label: 'Patients', value: '1000+', color: 'text-blue-500' },
              { icon: Activity, label: 'Risk Factors', value: '6+', color: 'text-green-500' },
              { icon: Target, label: 'Accuracy', value: '95%', color: 'text-purple-500' },
              { icon: TrendingUp, label: 'Insights', value: '3', color: 'text-[#ff4d4d]' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 dark:from-white/10 dark:to-white/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                <div className="relative backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-6 shadow-xl">
                  <stat.icon className={`w-8 h-8 ${stat.color} mb-3`} />
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full p-1"
        >
          <div className="w-1.5 h-3 bg-[#ff4d4d] rounded-full mx-auto"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}
