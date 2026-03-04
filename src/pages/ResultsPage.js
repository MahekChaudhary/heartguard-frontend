import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Activity, Utensils, Stethoscope, MapPin, ArrowLeft, AlertTriangle, Check, X, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import axios from 'axios';
import NearbyHospitals from '../components/NearbyHospitals';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const getRiskConfig = (level) => {
  const configs = {
    very_low: { color: 'bg-emerald-500', textColor: 'text-emerald-600', bgLight: 'bg-emerald-50', label: 'Very Low Risk' },
    low: { color: 'bg-green-500', textColor: 'text-green-600', bgLight: 'bg-green-50', label: 'Low Risk' },
    moderate: { color: 'bg-yellow-500', textColor: 'text-yellow-600', bgLight: 'bg-yellow-50', label: 'Moderate Risk' },
    high: { color: 'bg-orange-500', textColor: 'text-orange-600', bgLight: 'bg-orange-50', label: 'High Risk' },
    critical: { color: 'bg-red-600', textColor: 'text-red-600', bgLight: 'bg-red-50', label: 'Critical Risk' }
  };
  return configs[level] || configs.moderate;
};

const RecommendationCard = ({ icon: Icon, title, items, type, iconBg }) => (
  <Card className="border-slate-100 shadow-sm h-full">
    <CardHeader className="pb-3">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}><Icon className="w-5 h-5" /></div>
        <CardTitle className="font-heading text-lg">{title}</CardTitle>
      </div>
    </CardHeader>
    <CardContent className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2">
          {type === 'do' ? <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" /> : type === 'dont' ? <X className="w-5 h-5 text-red-500 mt-0.5 shrink-0" /> : <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />}
          <span className="text-slate-600 text-sm">{item}</span>
        </div>
      ))}
    </CardContent>
  </Card>
);

const ResultsPage = () => {
  const { id } = useParams();
  const { getAuthHeader } = useAuth();
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        const response = await axios.get(`${API}/predictions/${id}`, getAuthHeader());
        setPrediction(response.data);
      } catch (err) {
        setError('Failed to load prediction results');
      } finally {
        setLoading(false);
      }
    };
    fetchPrediction();
  }, [id, getAuthHeader]);

  if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div></div>;

  if (error || !prediction) return (
    <div className="min-h-screen bg-slate-50" data-testid="results-error">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="font-heading text-2xl font-bold text-slate-900 mb-2">{error || 'Prediction not found'}</h2>
        <Link to="/dashboard"><Button className="mt-4">Back to Dashboard</Button></Link>
      </div>
    </div>
  );

  const riskConfig = getRiskConfig(prediction.risk_level);
  const rec = prediction.recommendations;
  const showHospitals = ['high', 'critical'].includes(prediction.risk_level);

  return (
    <div className="min-h-screen bg-slate-50" data-testid="results-page">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6">
          <ArrowLeft className="w-4 h-4" />Back to Dashboard
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className={`${riskConfig.bgLight} border-2 mb-8`}>
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle className="text-slate-200" strokeWidth="10" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
                    <circle className={riskConfig.textColor} strokeWidth="10" strokeDasharray={`${prediction.risk_score * 2.51} 251`} strokeLinecap="round" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-4xl font-bold text-slate-900" data-testid="risk-score">{prediction.risk_score}%</span>
                    <span className="text-sm text-slate-500">Risk Score</span>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${riskConfig.color} text-white font-semibold mb-4`}>
                    <Heart className="w-5 h-5" /><span data-testid="risk-level">{riskConfig.label}</span>
                  </div>
                  <h1 className="font-heading text-2xl font-bold text-slate-900 mb-2">{rec.status}</h1>
                  <p className="text-slate-600">Based on analysis by 4 ML models using your health parameters</p>
                  <div className="flex items-center gap-2 mt-4 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />{new Date(prediction.created_at).toLocaleString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <h2 className="font-heading text-xl font-bold text-slate-900 mb-4">Model Predictions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(prediction.model_predictions).map(([model, data]) => (
              <Card key={model} className="border-slate-100 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-sm text-slate-500 mb-1 capitalize">{model.replace('_', ' ')}</div>
                  <div className="flex items-end gap-2">
                    <span className="font-heading text-2xl font-bold text-slate-900">{data.probability}%</span>
                    <span className={`text-sm ${data.prediction === 1 ? 'text-red-500' : 'text-green-500'}`}>{data.prediction === 1 ? 'Risk' : 'Safe'}</span>
                  </div>
                  <Progress value={data.probability} className="h-2 mt-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Tabs defaultValue="exercise" className="w-full">
            <TabsList className="w-full justify-start mb-6 bg-white border border-slate-200 p-1 rounded-xl">
              <TabsTrigger value="exercise" className="rounded-lg data-[state=active]:bg-slate-900 data-[state=active]:text-white"><Activity className="w-4 h-4 mr-2" /> Exercise</TabsTrigger>
              <TabsTrigger value="diet" className="rounded-lg data-[state=active]:bg-slate-900 data-[state=active]:text-white"><Utensils className="w-4 h-4 mr-2" /> Diet</TabsTrigger>
              <TabsTrigger value="doctor" className="rounded-lg data-[state=active]:bg-slate-900 data-[state=active]:text-white"><Stethoscope className="w-4 h-4 mr-2" /> Doctor</TabsTrigger>
              {showHospitals && <TabsTrigger value="hospital" className="rounded-lg data-[state=active]:bg-slate-900 data-[state=active]:text-white"><MapPin className="w-4 h-4 mr-2" /> Hospitals</TabsTrigger>}
            </TabsList>

            <TabsContent value="exercise" data-testid="exercise-recommendations">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-slate-100 shadow-sm">
                  <CardHeader><CardTitle className="font-heading flex items-center gap-2"><Activity className="w-5 h-5 text-teal-600" />Exercise Guidelines</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className={`p-3 rounded-lg ${rec.exercise.allowed ? 'bg-green-50' : 'bg-red-50'}`}>
                      <span className={rec.exercise.allowed ? 'text-green-700' : 'text-red-700'}>{rec.exercise.allowed ? '✓ Exercise Allowed' : '✗ Exercise Not Recommended'}</span>
                    </div>
                    <p className="text-slate-600">{rec.exercise.details}</p>
                    {rec.exercise.frequency && <div className="text-sm text-slate-500"><strong>Frequency:</strong> {rec.exercise.frequency}</div>}
                  </CardContent>
                </Card>
                {rec.exercise.activities?.length > 0 && <RecommendationCard icon={Activity} title="Recommended Activities" items={rec.exercise.activities} type="do" iconBg="bg-teal-50 text-teal-600" />}
                {rec.exercise.avoid?.length > 0 && <RecommendationCard icon={X} title="Activities to Avoid" items={rec.exercise.avoid} type="dont" iconBg="bg-red-50 text-red-600" />}
                {rec.exercise.warnings?.length > 0 && <RecommendationCard icon={AlertTriangle} title="Important Warnings" items={rec.exercise.warnings} type="warn" iconBg="bg-yellow-50 text-yellow-600" />}
              </div>
            </TabsContent>

            <TabsContent value="diet" data-testid="diet-recommendations">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-slate-100 shadow-sm">
                  <CardHeader><CardTitle className="font-heading flex items-center gap-2"><Utensils className="w-5 h-5 text-orange-600" />Diet Plan</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-3 rounded-lg bg-orange-50"><span className="text-orange-700 font-medium">{rec.diet.type}</span></div>
                    <p className="text-slate-600">{rec.diet.details}</p>
                    {rec.diet.restrictions && <div className="text-sm text-slate-500"><strong>Restrictions:</strong> {rec.diet.restrictions}</div>}
                    {rec.diet.cholesterol_target && <div className="text-sm text-slate-500"><strong>Cholesterol Target:</strong> {rec.diet.cholesterol_target}</div>}
                  </CardContent>
                </Card>
                {rec.diet.recommendations?.length > 0 && <RecommendationCard icon={Check} title="Foods to Include" items={rec.diet.recommendations} type="do" iconBg="bg-green-50 text-green-600" />}
                {rec.diet.include?.length > 0 && <RecommendationCard icon={Check} title="Foods to Include" items={rec.diet.include} type="do" iconBg="bg-green-50 text-green-600" />}
                {rec.diet.avoid?.length > 0 && <RecommendationCard icon={X} title="Foods to Avoid" items={rec.diet.avoid} type="dont" iconBg="bg-red-50 text-red-600" />}
              </div>
            </TabsContent>

            <TabsContent value="doctor" data-testid="doctor-recommendations">
              <Card className="border-slate-100 shadow-sm">
                <CardHeader><CardTitle className="font-heading flex items-center gap-2"><Stethoscope className="w-5 h-5 text-blue-600" />Doctor Consultation</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  <div className={`p-4 rounded-lg ${rec.doctor.required ? 'bg-red-50 border border-red-200' : rec.doctor.optional ? 'bg-yellow-50 border border-yellow-200' : 'bg-green-50 border border-green-200'}`}>
                    <span className={rec.doctor.required ? 'text-red-700 font-semibold' : rec.doctor.optional ? 'text-yellow-700' : 'text-green-700'}>
                      {rec.doctor.required ? (rec.doctor.urgent ? '🚨 URGENT: Immediate Consultation Required' : '⚠️ Consultation Required') : rec.doctor.optional ? '💡 Optional Consultation' : '✓ No Consultation Needed'}
                    </span>
                  </div>
                  {rec.doctor.specialist && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-slate-50"><div className="text-sm text-slate-500 mb-1">Specialist</div><div className="font-semibold text-slate-900">{rec.doctor.specialist}</div></div>
                      {rec.doctor.schedule && <div className="p-4 rounded-lg bg-slate-50"><div className="text-sm text-slate-500 mb-1">Schedule</div><div className="font-semibold text-slate-900">{rec.doctor.schedule}</div></div>}
                    </div>
                  )}
                  {rec.doctor.tests?.length > 0 && (
                    <div>
                      <div className="text-sm text-slate-500 mb-2">Recommended Tests</div>
                      <div className="flex flex-wrap gap-2">
                        {rec.doctor.tests.map((test, i) => (<span key={i} className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm">{test}</span>))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {showHospitals && (
              <TabsContent value="hospital" data-testid="hospital-recommendations">
                <NearbyHospitals riskLevel={prediction.risk_level} />
              </TabsContent>
            )}
          </Tabs>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-8">
          <Card className="border-slate-100 shadow-sm">
            <CardHeader><CardTitle className="font-heading">Your Input Data</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.entries(prediction.input_data).map(([key, value]) => (
                  <div key={key} className="p-3 rounded-lg bg-slate-50">
                    <div className="text-xs text-slate-500 uppercase mb-1">{key}</div>
                    <div className="font-semibold text-slate-900">{value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="flex flex-wrap gap-4 mt-8">
          <Link to="/predict"><Button className="bg-slate-900 hover:bg-slate-800" data-testid="new-prediction-btn"><Heart className="w-4 h-4 mr-2" /> New Prediction</Button></Link>
          <Link to="/dashboard"><Button variant="outline">Back to Dashboard</Button></Link>
        </div>
      </main>
    </div>
  );
};

export default ResultsPage;
