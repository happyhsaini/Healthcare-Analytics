import { motion } from 'motion/react';
import { Database, Activity, BarChart3, Target } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const miniChartData = [
  { value: 30 }, { value: 45 }, { value: 35 }, { value: 50 }, { value: 42 }, { value: 60 }, { value: 55 }
];

export function StatsSection() {
  const stats = [
    {
      icon: Database,
      title: '1000+ Records',
      description: 'Patient data analyzed',
      value: '1,234',
      trend: '+12.5%',
      color: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-500'
    },
    {
      icon: Activity,
      title: '6+ Risk Factors',
      description: 'Key health indicators',
      value: '6',
      trend: '100%',
      color: 'from-green-500 to-green-600',
      iconBg: 'bg-green-500/10',
      iconColor: 'text-green-500'
    },
    {
      icon: BarChart3,
      title: '3 Dashboards',
      description: 'Interactive analytics',
      value: '3',
      trend: 'Active',
      color: 'from-purple-500 to-purple-600',
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-500'
    },
    {
      icon: Target,
      title: '95% Accuracy',
      description: 'Prediction model',
      value: '95%',
      trend: '+2.1%',
      color: 'from-[#ff4d4d] to-[#ff6b6b]',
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
            Platform Analytics
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Real-time insights and performance metrics
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
              
              {/* Card */}
              <div className="relative h-full backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-3xl p-6 shadow-xl overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <div className={`w-full h-full bg-gradient-to-br ${stat.color} rounded-full blur-3xl`}></div>
                </div>

                {/* Icon */}
                <div className={`${stat.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-7 h-7 ${stat.iconColor}`} />
                </div>

                {/* Stats */}
                <div className="space-y-2 mb-4">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </h3>
                  <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                    {stat.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    {stat.description}
                  </p>
                </div>

                {/* Mini Chart */}
                <div className="h-12 -mx-2 mb-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={miniChartData}>
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={stat.iconColor.includes('blue') ? '#3b82f6' : 
                               stat.iconColor.includes('green') ? '#10b981' : 
                               stat.iconColor.includes('purple') ? '#a855f7' : '#ff4d4d'}
                        strokeWidth={2}
                        dot={false}
                        animationDuration={2000}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Trend */}
                <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${stat.color} text-white`}>
                  <span>{stat.trend}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
