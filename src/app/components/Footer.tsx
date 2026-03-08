import { Heart, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-gray-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-[#ff4d4d] blur-xl opacity-50 rounded-full"></div>
                <Heart className="w-8 h-8 text-[#ff4d4d] fill-[#ff4d4d] relative z-10" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#ff4d4d] to-[#ff6b6b] bg-clip-text text-transparent">
                Heart Disease Intelligence
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              AI-powered cardiovascular risk insights for healthcare professionals and policymakers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Dashboard', 'Prediction', 'Insights'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item.toLowerCase());
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-600 dark:text-gray-400 hover:text-[#ff4d4d] transition-colors text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Connect</h4>
            <div className="flex gap-4">
              {[
                { icon: Github, label: 'GitHub' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Mail, label: 'Email' }
              ].map((social) => (
                <motion.button
                  key={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-[#ff4d4d] hover:text-white flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 dark:border-white/10 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {currentYear} Heart Disease Intelligence. Made with{' '}
            <Heart className="inline-block w-4 h-4 text-[#ff4d4d] fill-[#ff4d4d]" />{' '}
            for better healthcare.
          </p>
        </div>
      </div>
    </footer>
  );
}
