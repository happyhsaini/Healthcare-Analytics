import { motion } from 'motion/react';
import { Users, Activity, Stethoscope, ExternalLink, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

export function DashboardSection() {
  const [selectedDashboard, setSelectedDashboard] = useState<string | null>(null);

  const dashboards = [
    {
      icon: Users,
      title: 'Demographic Analysis',
      description: 'Age, gender, geographic patterns',
      url: 'https://public.tableau.com/views/HeartDisease1_17727235338810/DemographicAnalysis?:language=en-GB&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      color: 'from-blue-500 to-cyan-500',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-500',
      stats: ['Age Groups', 'Gender Distribution', 'Geographic Trends']
    },
    {
      icon: Activity,
      title: 'Lifestyle Analysis',
      description: 'Smoking, exercise, diet',
      url: 'https://public.tableau.com/views/HeartDisease2_17727234593840/LifestyleFactors?:language=en-GB&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      color: 'from-green-500 to-emerald-500',
      iconBg: 'bg-green-500/10',
      iconColor: 'text-green-500',
      stats: ['Smoking Habits', 'Exercise Patterns', 'Dietary Factors']
    },
    {
      icon: Stethoscope,
      title: 'Medical Analysis',
      description: 'BP, cholesterol, diabetes',
      url: 'https://public.tableau.com/views/HeartDiseasemedical/MedicalConditions?:language=en-GB&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      color: 'from-[#ff4d4d] to-orange-500',
      iconBg: 'bg-[#ff4d4d]/10',
      iconColor: 'text-[#ff4d4d]',
      stats: ['Blood Pressure', 'Cholesterol Levels', 'Diabetes Status']
    }
  ];

  return (
    <section id="dashboard" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-[#ff4d4d] dark:from-white dark:to-[#ff4d4d] bg-clip-text text-transparent">
            Interactive Dashboards
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Deep dive into cardiovascular health analytics
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {dashboards.map((dashboard, index) => (
            <motion.div
              key={dashboard.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${dashboard.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
              
              {/* Card */}
              <div className="relative h-full backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-3xl overflow-hidden shadow-xl">
                {/* Header */}
                <div className="p-8 pb-6">
                  <div className={`${dashboard.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <dashboard.icon className={`w-8 h-8 ${dashboard.iconColor}`} />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {dashboard.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {dashboard.description}
                  </p>

                  {/* Stats Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {dashboard.stats.map((stat) => (
                      <span
                        key={stat}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300"
                      >
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="px-8 pb-8 space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedDashboard(dashboard.url)}
                    className={`w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${dashboard.color} text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all`}
                  >
                    <Maximize2 className="w-4 h-4" />
                    View in Modal
                  </motion.button>

                  <motion.a
                    href={dashboard.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white/80 dark:bg-white/10 backdrop-blur-sm text-gray-900 dark:text-white rounded-xl font-semibold border border-gray-200 dark:border-white/20 hover:border-gray-300 dark:hover:border-white/30 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open in New Tab
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dashboard Modal */}
      <Dialog open={!!selectedDashboard} onOpenChange={() => setSelectedDashboard(null)}>
        <DialogContent className="max-w-[95vw] w-full h-[90vh] p-0">
          <DialogHeader className="px-6 pt-6 pb-4">
            <DialogTitle className="text-2xl font-bold">
              {dashboards.find(d => d.url === selectedDashboard)?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="w-full h-full px-6 pb-6">
            <iframe
              src={selectedDashboard || ''}
              className="w-full h-full rounded-xl border border-gray-200 dark:border-gray-700"
              title="Dashboard"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
