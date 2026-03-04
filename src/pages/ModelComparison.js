import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Activity, Cpu, Zap, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import Navbar from '../components/Navbar';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ModelCard = ({ name, accuracy, precision, recall, f1_score, description, delay, isTop }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
    <Card className={`border-slate-100 shadow-sm h-full ${isTop ? 'ring-2 ring-teal-500' : ''}`}>
      {isTop && <div className="bg-teal-500 text-white text-center py-1 text-sm font-medium">Best Performing Model</div>}
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl ${isTop ? 'bg-teal-500' : 'bg-slate-100'} flex items-center justify-center`}>
            <Cpu className={`w-6 h-6 ${isTop ? 'text-white' : 'text-slate-600'}`} />
          </div>
          <div>
            <CardTitle className="font-heading text-lg">{name}</CardTitle>
            <CardDescription className="text-xs">{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {[['Accuracy', accuracy], ['Precision', precision], ['Recall', recall], ['F1-Score', f1_score]].map(([label, val]) => (
          <div key={label}>
            <div className="flex justify-between text-sm mb-1"><span className="text-slate-600">{label}</span><span className="font-semibold text-slate-900">{val}%</span></div>
            <Progress value={val} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  </motion.div>
);

const ModelComparison = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await axios.get(`${API}/model-metrics`);
        setMetrics(response.data);
      } catch (error) {
        console.error('Failed to fetch metrics:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div></div>;

  const chartData = metrics ? Object.entries(metrics).map(([key, data]) => ({
    name: data.name, Accuracy: data.accuracy, Precision: data.precision, Recall: data.recall, F1: data.f1_score
  })) : [];

  const radarData = metrics ? Object.entries(metrics).map(([key, data]) => ({
    model: data.name.replace(' ', '\n'), accuracy: data.accuracy, precision: data.precision, recall: data.recall, f1: data.f1_score
  })) : [];

  const bestModel = metrics ? Object.entries(metrics).reduce((best, [key, data]) => data.accuracy > (best?.accuracy || 0) ? { key, ...data } : best, null) : null;

  return (
    <div className="min-h-screen bg-slate-50" data-testid="models-page">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-purple-500 flex items-center justify-center mx-auto mb-4"><BarChart2 className="w-8 h-8 text-white" /></div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-4">ML Model Comparison</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Compare accuracy and performance metrics of all 4 machine learning models used in HeartGuard AI</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="border-slate-100 shadow-sm"><CardContent className="p-4 text-center"><Cpu className="w-8 h-8 text-purple-500 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-slate-900">4</div><div className="text-sm text-slate-500">ML Models</div></CardContent></Card>
          <Card className="border-slate-100 shadow-sm bg-teal-50 border-teal-200"><CardContent className="p-4 text-center"><Target className="w-8 h-8 text-teal-600 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-teal-700">{bestModel?.accuracy}%</div><div className="text-sm text-teal-600">Best Accuracy</div></CardContent></Card>
          <Card className="border-slate-100 shadow-sm"><CardContent className="p-4 text-center"><Activity className="w-8 h-8 text-blue-500 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-slate-900">10</div><div className="text-sm text-slate-500">Input Features</div></CardContent></Card>
          <Card className="border-slate-100 shadow-sm"><CardContent className="p-4 text-center"><TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-slate-900">Weighted</div><div className="text-sm text-slate-500">Ensemble</div></CardContent></Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics && Object.entries(metrics).map(([key, data], index) => (
            <ModelCard key={key} name={data.name} accuracy={data.accuracy} precision={data.precision} recall={data.recall} f1_score={data.f1_score} description={data.description} delay={0.1 + index * 0.1} isTop={data.accuracy === bestModel?.accuracy} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card className="border-slate-100 shadow-sm">
              <CardHeader><CardTitle className="font-heading">Performance Comparison</CardTitle><CardDescription>Accuracy, Precision, Recall, and F1-Score by model</CardDescription></CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis domain={[80, 95]} tick={{ fontSize: 12 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                      <Legend />
                      <Bar dataKey="Accuracy" fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Precision" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Recall" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="F1" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Card className="border-slate-100 shadow-sm">
              <CardHeader><CardTitle className="font-heading">Model Characteristics</CardTitle><CardDescription>Radar view of each model's strengths</CardDescription></CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="model" tick={{ fontSize: 11 }} />
                      <PolarRadiusAxis domain={[80, 95]} tick={{ fontSize: 10 }} />
                      <Radar name="Accuracy" dataKey="accuracy" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                      <Radar name="F1-Score" dataKey="f1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-8">
          <Card className="border-slate-100 shadow-sm">
            <CardHeader><CardTitle className="font-heading">How Our Ensemble Works</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 rounded-lg bg-slate-50">
                  <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-500" /> Weighted Voting</h4>
                  <p className="text-sm text-slate-600">We combine predictions from all 4 models using weighted voting. XGBoost and Random Forest get higher weights (0.3 each) due to better accuracy, while Logistic Regression and SVM contribute 0.2 each.</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50">
                  <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2"><Target className="w-5 h-5 text-teal-500" /> Risk Score Calculation</h4>
                  <p className="text-sm text-slate-600">The final risk score is calculated as a weighted average of probability outputs from each model, then mapped to 5 risk levels: Very Low (0-25%), Low (26-50%), Moderate (51-75%), High (76-90%), Critical (91-100%).</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default ModelComparison;
