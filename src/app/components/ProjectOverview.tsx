import { motion } from 'motion/react';
import { FileText, Target, Microscope } from 'lucide-react';

export function ProjectOverview() {
  const cards = [
    {
      icon: FileText,
      title: 'Data Scope',
      description: 'Comprehensive analysis of 1000+ patient records including demographics, lifestyle factors, and medical conditions to identify heart disease patterns.',
      color: 'from-blue-500 to-cyan-500',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-500'
    },
    {
      icon: Target,
      title: 'Objective',
      description: 'Develop an AI-powered prediction system to assess cardiovascular risk and provide actionable insights for healthcare professionals and policymakers.',
      color: 'from-purple-500 to-pink-500',
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-500'
    },
    {
      icon: Microscope,
      title: 'Methodology',
      description: 'Advanced machine learning algorithms combined with interactive data visualization to deliver 95% accurate risk assessments and trend analysis.',
      color: 'from-[#ff4d4d] to-orange-500',
      iconBg: 'bg-[#ff4d4d]/10',
      iconColor: 'text-[#ff4d4d]'
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-[#ff4d4d] dark:from-white dark:to-[#ff4d4d] bg-clip-text text-transparent">
            Project Overview
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Understanding the foundation of our analytics platform
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
              
              {/* Card */}
              <div className="relative h-full backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-3xl p-8 shadow-xl overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute -top-10 -right-10 w-40 h-40 opacity-5">
                  <div className={`w-full h-full bg-gradient-to-br ${card.color} rounded-full blur-3xl`}></div>
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`${card.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}
                >
                  <card.icon className={`w-8 h-8 ${card.iconColor}`} />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {card.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {card.description}
                </p>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
