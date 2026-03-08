import { motion, AnimatePresence } from 'motion/react';
import { Heart, AlertCircle, CheckCircle, TrendingUp, Activity } from 'lucide-react';
import { useState } from 'react';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Input } from './ui/input';

interface PredictionResult {
  riskLevel: 'Low' | 'Medium' | 'High';
  percentage: number;
  suggestions: string[];
}

export function PredictionModule() {
  const [age, setAge] = useState([45]);
  const [gender, setGender] = useState('male');
  const [bmi, setBmi] = useState('25');
  const [smoking, setSmoking] = useState(false);
  const [diabetes, setDiabetes] = useState(false);
  const [bloodPressure, setBloodPressure] = useState('120/80');
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const calculateRisk = () => {
    // Validation
    if (!bmi || parseFloat(bmi) < 10 || parseFloat(bmi) > 60) {
      alert('Please enter a valid BMI between 10 and 60');
      return;
    }

    if (!bloodPressure || !bloodPressure.includes('/')) {
      alert('Please enter blood pressure in format: 120/80');
      return;
    }

    setIsCalculating(true);
    setResult(null);

    setTimeout(() => {
      let riskScore = 0;
      
      // Age factor
      if (age[0] > 60) riskScore += 30;
      else if (age[0] > 45) riskScore += 20;
      else riskScore += 10;

      // Gender factor
      if (gender === 'male') riskScore += 10;

      // BMI factor
      const bmiValue = parseFloat(bmi);
      if (bmiValue > 30) riskScore += 20;
      else if (bmiValue > 25) riskScore += 15;

      // Lifestyle factors
      if (smoking) riskScore += 25;
      if (diabetes) riskScore += 20;

      // Blood pressure
      const systolic = parseInt(bloodPressure.split('/')[0]);
      if (systolic > 140) riskScore += 20;
      else if (systolic > 130) riskScore += 15;

      // Determine risk level
      let riskLevel: 'Low' | 'Medium' | 'High';
      let suggestions: string[];

      if (riskScore < 40) {
        riskLevel = 'Low';
        suggestions = [
          'Maintain regular exercise routine',
          'Continue healthy diet habits',
          'Schedule annual check-ups',
          'Monitor blood pressure regularly'
        ];
      } else if (riskScore < 70) {
        riskLevel = 'Medium';
        suggestions = [
          'Increase physical activity to 30 min/day',
          'Reduce sodium intake',
          'Consider lifestyle modifications',
          'Consult healthcare provider',
          'Monitor cholesterol levels'
        ];
      } else {
        riskLevel = 'High';
        suggestions = [
          'Immediate medical consultation recommended',
          'Strict blood pressure monitoring',
          'Consider medication options',
          'Implement stress reduction techniques',
          'Regular cardiac screenings'
        ];
      }

      setResult({
        riskLevel,
        percentage: Math.min(riskScore, 100),
        suggestions
      });
      setIsCalculating(false);
    }, 2000);
  };

  return (
    <section id="prediction" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 via-transparent to-blue-50/50 dark:from-red-950/10 dark:via-transparent dark:to-blue-950/10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff4d4d]/10 dark:bg-[#ff4d4d]/20 border border-[#ff4d4d]/30 mb-6">
            <Activity className="w-4 h-4 text-[#ff4d4d]" />
            <span className="text-sm font-medium text-[#ff4d4d]">AI-Powered Risk Assessment</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-[#ff4d4d] dark:from-white dark:to-[#ff4d4d] bg-clip-text text-transparent">
            Heart Disease Prediction
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Get instant cardiovascular risk assessment with AI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Heart className="w-6 h-6 text-[#ff4d4d]" />
                Patient Information
              </h3>

              <div className="space-y-6">
                {/* Age Slider */}
                <div>
                  <Label className="mb-3 block">Age: {age[0]} years</Label>
                  <Slider
                    value={age}
                    onValueChange={setAge}
                    min={18}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Gender */}
                <div>
                  <Label className="mb-3 block">Gender</Label>
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* BMI */}
                <div>
                  <Label className="mb-3 block">BMI (Body Mass Index)</Label>
                  <Input
                    type="number"
                    value={bmi}
                    onChange={(e) => setBmi(e.target.value)}
                    placeholder="e.g., 25.5"
                    className="w-full"
                  />
                </div>

                {/* Blood Pressure */}
                <div>
                  <Label className="mb-3 block">Blood Pressure (Systolic/Diastolic)</Label>
                  <Input
                    type="text"
                    value={bloodPressure}
                    onChange={(e) => setBloodPressure(e.target.value)}
                    placeholder="e.g., 120/80"
                    className="w-full"
                  />
                </div>

                {/* Smoking Toggle */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/5">
                  <div>
                    <Label className="text-base">Current Smoker</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Do you smoke regularly?</p>
                  </div>
                  <Switch checked={smoking} onCheckedChange={setSmoking} />
                </div>

                {/* Diabetes Toggle */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/5">
                  <div>
                    <Label className="text-base">Diabetes</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Have you been diagnosed?</p>
                  </div>
                  <Switch checked={diabetes} onCheckedChange={setDiabetes} />
                </div>

                {/* Calculate Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={calculateRisk}
                  disabled={isCalculating}
                  className="w-full mt-6 py-4 bg-gradient-to-r from-[#ff4d4d] to-[#ff6b6b] text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCalculating ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      Analyzing...
                    </span>
                  ) : (
                    'Calculate Risk'
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right: Result Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="backdrop-blur-xl bg-white/60 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-3xl p-8 shadow-xl h-full">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-[#ff4d4d]" />
                Risk Assessment
              </h3>

              <AnimatePresence mode="wait">
                {isCalculating ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-96"
                  >
                    <div className="relative w-32 h-32 mb-6">
                      <div className="absolute inset-0 border-4 border-gray-200 dark:border-gray-700 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-[#ff4d4d] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-400">Analyzing your data...</p>
                  </motion.div>
                ) : result ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="space-y-6"
                  >
                    {/* Circular Progress */}
                    <div className="flex flex-col items-center">
                      <div className="relative w-48 h-48 mb-6">
                        <svg className="transform -rotate-90 w-48 h-48">
                          <circle
                            cx="96"
                            cy="96"
                            r="88"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="none"
                            className="text-gray-200 dark:text-gray-700"
                          />
                          <motion.circle
                            cx="96"
                            cy="96"
                            r="88"
                            stroke={result.riskLevel === 'Low' ? '#10b981' : result.riskLevel === 'Medium' ? '#f59e0b' : '#ff4d4d'}
                            strokeWidth="12"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: result.percentage / 100 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            strokeDasharray={`${2 * Math.PI * 88}`}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-4xl font-bold text-gray-900 dark:text-white">
                            {result.percentage}%
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">Risk Score</span>
                        </div>
                      </div>

                      {/* Risk Level Badge */}
                      <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
                        result.riskLevel === 'Low' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                        result.riskLevel === 'Medium' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                        'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                      }`}>
                        {result.riskLevel === 'Low' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        <span className="font-semibold text-lg">{result.riskLevel} Risk</span>
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                        <Heart className="w-5 h-5 text-[#ff4d4d]" />
                        Health Recommendations
                      </h4>
                      <ul className="space-y-3">
                        {result.suggestions.map((suggestion, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5"
                          >
                            <CheckCircle className="w-5 h-5 text-[#ff4d4d] flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">{suggestion}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-96 text-center"
                  >
                    <Heart className="w-20 h-20 text-gray-300 dark:text-gray-700 mb-6" />
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
                      No analysis yet
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      Fill in your information and click Calculate Risk to get started
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}