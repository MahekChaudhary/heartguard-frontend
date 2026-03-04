import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Activity, Shield, Users, BarChart2, FileText, ArrowRight, Stethoscope } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="p-8 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 card-hover"
  >
    <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-6">
      <Icon className="w-6 h-6 text-teal-600" />
    </div>
    <h3 className="font-heading font-semibold text-xl text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

const StatCard = ({ value, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    className="text-center"
  >
    <div className="font-heading text-4xl font-bold text-slate-900 mb-2">{value}</div>
    <div className="text-slate-500 text-sm">{label}</div>
  </motion.div>
);

const LandingPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-teal-50/30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-100 mb-8">
                <Heart className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-medium text-teal-700">AI-Powered Heart Health Analysis</span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
                Predict Heart Attack Risk with{' '}
                <span className="text-teal-600">Machine Learning</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                HeartGuard AI uses 4 advanced ML models to analyze your health data and provide personalized risk assessment with actionable recommendations.
              </p>
              <div className="flex flex-wrap gap-4">
                {user ? (
                  <Link to="/predict">
                    <Button data-testid="start-prediction-btn" size="lg" className="bg-slate-900 hover:bg-slate-800 text-white h-12 px-8 rounded-xl btn-press">
                      Start Prediction <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                ) : (
                  <Link to="/register">
                    <Button data-testid="get-started-btn" size="lg" className="bg-slate-900 hover:bg-slate-800 text-white h-12 px-8 rounded-xl btn-press">
                      Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                )}
                <Link to="/literature">
                  <Button data-testid="view-research-btn" variant="outline" size="lg" className="h-12 px-8 rounded-xl border-slate-300">
                    View Research
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.pexels.com/photos/7579823/pexels-photo-7579823.jpeg" alt="Doctor consultation" className="w-full h-[500px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-emerald-500 flex items-center justify-center">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-2xl text-slate-900">91.5%</div>
                    <div className="text-slate-500 text-sm">Model Accuracy</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard value="4" label="ML Models" delay={0.1} />
            <StatCard value="91.5%" label="Best Accuracy" delay={0.2} />
            <StatCard value="10" label="Health Parameters" delay={0.3} />
            <StatCard value="5" label="Risk Levels" delay={0.4} />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Comprehensive Heart Health Analysis</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Our platform combines multiple machine learning algorithms for accurate risk assessment</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard icon={Activity} title="Multi-Model Analysis" description="We use 4 different ML models (Logistic Regression, Random Forest, SVM, XGBoost) and combine their predictions for accurate results." delay={0.1} />
            <FeatureCard icon={Stethoscope} title="Personalized Recommendations" description="Get tailored advice on exercise, diet, doctor visits, and emergency preparedness based on your risk level." delay={0.2} />
            <FeatureCard icon={Shield} title="5 Risk Categories" description="From Very Low to Critical, understand exactly where you stand and what actions to take immediately." delay={0.3} />
            <FeatureCard icon={BarChart2} title="Model Comparison" description="View detailed accuracy metrics of each ML model and understand how they contribute to your prediction." delay={0.4} />
            <FeatureCard icon={FileText} title="Research-Backed" description="Our methodology is based on latest research papers from 2020-2024 in heart disease prediction." delay={0.5} />
            <FeatureCard icon={Users} title="Nearby Hospitals" description="For high-risk results, instantly find nearest cardiac emergency centers with Google Maps integration." delay={0.6} />
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Heart className="w-16 h-16 text-teal-400 mx-auto mb-8" />
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">Take Control of Your Heart Health Today</h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">Early detection is key. Our AI-powered system helps you understand your heart attack risk in minutes.</p>
            {user ? (
              <Link to="/predict">
                <Button data-testid="cta-predict-btn" size="lg" className="bg-teal-500 hover:bg-teal-400 text-white h-14 px-10 rounded-xl text-lg btn-press">
                  Start Free Prediction <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            ) : (
              <Link to="/register">
                <Button data-testid="cta-register-btn" size="lg" className="bg-teal-500 hover:bg-teal-400 text-white h-14 px-10 rounded-xl text-lg btn-press">
                  Create Free Account <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      <footer className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-slate-900">HeartGuard AI</span>
            </div>
            <div className="flex gap-8">
              <Link to="/literature" className="text-slate-600 hover:text-slate-900 transition-colors">Literature Review</Link>
              <Link to="/models" className="text-slate-600 hover:text-slate-900 transition-colors">Model Comparison</Link>
            </div>
            {/* Copyright */}
    <p className="text-slate-400 text-sm text-center">
      © 2026 Heart Attack Machine Learning Techniques. All Rights Reserved.
    </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
