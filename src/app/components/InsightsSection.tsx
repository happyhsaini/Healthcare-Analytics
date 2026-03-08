import { motion } from 'motion/react';
import { Lightbulb, TrendingUp, Users, AlertTriangle, Target, Filter } from 'lucide-react';
import { useState } from 'react';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

export function InsightsSection() {
  const [ageFilter, setAgeFilter] = useState([18, 80]);
  const [genderFilter, setGenderFilter] = useState('all');
  const [bmiFilter, setBmiFilter] = useState([18, 40]);
  const [smokingFilter, setSmokingFilter] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const insights = [
    {
      icon: TrendingUp,
      title: 'Age Correlation Findings',
      description: 'Analysis reveals that cardiovascular risk increases significantly after age 55, with a 65% higher incidence rate in the 60+ age group.',
      metric: '65%',
      metricLabel: 'Increase in 60+ group',
      color: 'from-blue-500 to-cyan-500',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-500',
      timeline: 'Year 1 Study'
    },
    {
      icon: Users,
      title: 'Gender Distribution Impact',
      description: 'Male patients show 40% higher risk compared to female patients, particularly in the 45-60 age range, suggesting hormonal protective factors.',
      metric: '40%',
      metricLabel: 'Higher male risk',
      color: 'from-purple-500 to-pink-500',
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-500',
      timeline: 'Year 1-2 Study'
    },
    {
      icon: AlertTriangle,
      title: 'Lifestyle Risk Factors',
      description: 'Smoking combined with high BMI creates a 3x multiplier effect on heart disease risk, making it the most critical preventable factor.',
      metric: '3x',
      metricLabel: 'Risk multiplier',
      color: 'from-[#ff4d4d] to-orange-500',
      iconBg: 'bg-[#ff4d4d]/10',
      iconColor: 'text-[#ff4d4d]',
      timeline: 'Year 2 Study'
    },
    {
      icon: Target,
      title: 'Blood Pressure Threshold',
      description: 'Systolic BP above 140 mmHg shows exponential risk increase. Early intervention at 130-140 range reduces complications by 50%.',
      metric: '50%',
      metricLabel: 'Reduction potential',
      color: 'from-green-500 to-emerald-500',
      iconBg: 'bg-green-500/10',
      iconColor: 'text-green-500',
      timeline: 'Year 2-3 Study'
    },
    {
      icon: Lightbulb,
      title: 'Diabetes Connection',
      description: 'Diabetic patients have 2.5x higher heart disease risk. Integrated management of both conditions shows promising results.',
      metric: '2.5x',
      metricLabel: 'Risk increase',
      color: 'from-amber-500 to-yellow-500',
      iconBg: 'bg-amber-500/10',
      iconColor: 'text-amber-500',
      timeline: 'Year 3 Study'
    },
    {
      icon: TrendingUp,
      title: 'Predictive Model Success',
      description: 'Our AI model achieves 95% accuracy in risk prediction, enabling early intervention and personalized treatment plans.',
      metric: '95%',
      metricLabel: 'Model accuracy',
      color: 'from-indigo-500 to-purple-500',
      iconBg: 'bg-indigo-500/10',
      iconColor: 'text-indigo-500',
      timeline: 'Current'
    }
  ];

  return (
    <section id="insights" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-[#ff4d4d] dark:from-white dark:to-[#ff4d4d] bg-clip-text text-transparent">
            Key Insights & Findings
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Data-driven discoveries from our comprehensive analysis
          </p>

          {/* Filter Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-2xl hover:border-[#ff4d4d] transition-all"
          >
            <Filter className="w-5 h-5 text-[#ff4d4d]" />
            <span>{showFilters ? 'Hide' : 'Show'} Filters</span>
          </motion.button>
        </motion.div>

        {/* Filter Sidebar */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-12"
          >
            <div className="backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5 text-[#ff4d4d]" />
                Data Filters
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Age Range */}
                <div>
                  <Label className="mb-3 block">
                    Age Range: {ageFilter[0]} - {ageFilter[1]} years
                  </Label>
                  <Slider
                    value={ageFilter}
                    onValueChange={setAgeFilter}
                    min={18}
                    max={100}
                    step={1}
                  />
                </div>

                {/* Gender */}
                <div>
                  <Label className="mb-3 block">Gender</Label>
                  <Select value={genderFilter} onValueChange={setGenderFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Genders</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* BMI Range */}
                <div>
                  <Label className="mb-3 block">
                    BMI Range: {bmiFilter[0]} - {bmiFilter[1]}
                  </Label>
                  <Slider
                    value={bmiFilter}
                    onValueChange={setBmiFilter}
                    min={15}
                    max={50}
                    step={1}
                  />
                </div>

                {/* Smoking */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/5">
                  <div>
                    <Label className="text-base">Smokers Only</Label>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Filter by smoking status</p>
                  </div>
                  <Switch checked={smokingFilter} onCheckedChange={setSmokingFilter} />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Timeline of Insights */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#ff4d4d] via-purple-500 to-blue-500 transform -translate-x-1/2"></div>

          <div className="space-y-8">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Card */}
                <div className="lg:w-1/2">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="group relative"
                  >
                    {/* Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${insight.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity`}></div>
                    
                    {/* Card Content */}
                    <div className="relative backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-3xl p-8 shadow-xl">
                      {/* Timeline Badge */}
                      <div className="absolute -top-3 right-8 px-4 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-xs font-semibold text-gray-600 dark:text-gray-400">
                        {insight.timeline}
                      </div>

                      <div className="flex items-start gap-4 mb-4">
                        <div className={`${insight.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0`}>
                          <insight.icon className={`w-7 h-7 ${insight.iconColor}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            {insight.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                        {insight.description}
                      </p>

                      {/* Metric */}
                      <div className={`inline-flex items-baseline gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${insight.color} bg-opacity-10`}>
                        <span className={`text-3xl font-bold bg-gradient-to-r ${insight.color} bg-clip-text text-transparent`}>
                          {insight.metric}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {insight.metricLabel}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for timeline */}
                <div className="hidden lg:block lg:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="backdrop-blur-xl bg-gradient-to-br from-[#ff4d4d]/10 to-purple-500/10 dark:from-[#ff4d4d]/20 dark:to-purple-500/20 border border-[#ff4d4d]/30 dark:border-[#ff4d4d]/20 rounded-3xl p-8 text-center">
            <Lightbulb className="w-12 h-12 text-[#ff4d4d] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Key Takeaway
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Early detection and lifestyle modifications can reduce heart disease risk by up to 50%. 
              Our AI-powered platform enables healthcare professionals to make data-driven decisions 
              and implement personalized prevention strategies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
