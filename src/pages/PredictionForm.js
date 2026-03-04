import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, User, Activity, Stethoscope, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const InputField = ({ label, children }) => (
  <div className="space-y-2">
    <Label className="text-slate-700 font-medium">{label}</Label>
    {children}
  </div>
);

const PredictionForm = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { getAuthHeader } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    age: '', sex: '', cp: '', trestbps: '', chol: '',
    fbs: '', restecg: '', thalch: '', exang: '', oldpeak: ''
  });

  const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  const isStep1Valid = formData.age && formData.sex !== '' && formData.cp !== '';
  const isStep2Valid = formData.trestbps && formData.chol && formData.fbs !== '' && formData.restecg !== '';
  const isStep3Valid = formData.thalch && formData.exang !== '' && formData.oldpeak !== '';

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        age: parseInt(formData.age), sex: parseInt(formData.sex), cp: parseInt(formData.cp),
        trestbps: parseInt(formData.trestbps), chol: parseInt(formData.chol),
        fbs: parseInt(formData.fbs), restecg: parseInt(formData.restecg),
        thalch: parseInt(formData.thalch), exang: parseInt(formData.exang),
        oldpeak: parseFloat(formData.oldpeak)
      };
      const response = await axios.post(`${API}/predict`, payload, getAuthHeader());
      toast.success('Prediction completed!');
      navigate(`/results/${response.data.id}`);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to process prediction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="prediction-form-page">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-slate-900 mb-2">Heart Risk Assessment</h1>
          <p className="text-slate-600">Enter your health data for AI-powered prediction</p>
        </motion.div>

        <div className="flex items-center justify-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${step >= s ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'}`}>{s}</div>
              {s < 3 && <div className={`w-12 h-1 rounded ${step > s ? 'bg-slate-900' : 'bg-slate-200'}`} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="border-slate-100 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="font-heading">Personal Information</CardTitle>
                    <CardDescription>Basic demographic details</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <InputField label="Age">
                  <Input type="number" data-testid="age-input" placeholder="Enter your age" value={formData.age} onChange={(e) => handleChange('age', e.target.value)} min={1} max={120} className="h-12 rounded-xl" />
                </InputField>
                <InputField label="Sex">
                  <Select value={formData.sex} onValueChange={(v) => handleChange('sex', v)}>
                    <SelectTrigger data-testid="sex-select" className="h-12 rounded-xl"><SelectValue placeholder="Select sex" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Female</SelectItem>
                      <SelectItem value="1">Male</SelectItem>
                    </SelectContent>
                  </Select>
                </InputField>
                <InputField label="Chest Pain Type (CP)">
                  <Select value={formData.cp} onValueChange={(v) => handleChange('cp', v)}>
                    <SelectTrigger data-testid="cp-select" className="h-12 rounded-xl"><SelectValue placeholder="Select chest pain type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Typical Angina</SelectItem>
                      <SelectItem value="1">Atypical Angina</SelectItem>
                      <SelectItem value="2">Non-anginal Pain</SelectItem>
                      <SelectItem value="3">Asymptomatic</SelectItem>
                    </SelectContent>
                  </Select>
                </InputField>
                <div className="flex justify-end pt-4">
                  <Button onClick={() => setStep(2)} disabled={!isStep1Valid} data-testid="step1-next-btn" className="bg-slate-900 hover:bg-slate-800 h-12 px-8 rounded-xl">
                    Next Step <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="border-slate-100 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="font-heading">Vital Signs & Lab Results</CardTitle>
                    <CardDescription>Blood pressure, cholesterol and other metrics</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <InputField label="Resting Blood Pressure (mm Hg)">
                  <Input type="number" data-testid="trestbps-input" placeholder="e.g., 120" value={formData.trestbps} onChange={(e) => handleChange('trestbps', e.target.value)} min={50} max={300} className="h-12 rounded-xl" />
                </InputField>
                <InputField label="Serum Cholesterol (mg/dl)">
                  <Input type="number" data-testid="chol-input" placeholder="e.g., 200" value={formData.chol} onChange={(e) => handleChange('chol', e.target.value)} min={50} max={600} className="h-12 rounded-xl" />
                </InputField>
                <InputField label="Fasting Blood Sugar > 120 mg/dl">
                  <Select value={formData.fbs} onValueChange={(v) => handleChange('fbs', v)}>
                    <SelectTrigger data-testid="fbs-select" className="h-12 rounded-xl"><SelectValue placeholder="Select option" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">No (FBS ≤ 120 mg/dl)</SelectItem>
                      <SelectItem value="1">Yes (FBS &gt; 120 mg/dl)</SelectItem>
                    </SelectContent>
                  </Select>
                </InputField>
                <InputField label="Resting ECG Results">
                  <Select value={formData.restecg} onValueChange={(v) => handleChange('restecg', v)}>
                    <SelectTrigger data-testid="restecg-select" className="h-12 rounded-xl"><SelectValue placeholder="Select ECG result" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Normal</SelectItem>
                      <SelectItem value="1">ST-T Abnormality</SelectItem>
                      <SelectItem value="2">Left Ventricular Hypertrophy</SelectItem>
                    </SelectContent>
                  </Select>
                </InputField>
                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(1)} data-testid="step2-back-btn" className="h-12 px-8 rounded-xl">
                    <ArrowLeft className="mr-2 w-5 h-5" /> Back
                  </Button>
                  <Button onClick={() => setStep(3)} disabled={!isStep2Valid} data-testid="step2-next-btn" className="bg-slate-900 hover:bg-slate-800 h-12 px-8 rounded-xl">
                    Next Step <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="border-slate-100 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                    <Stethoscope className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <CardTitle className="font-heading">Exercise Test Results</CardTitle>
                    <CardDescription>Heart response during exercise</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <InputField label="Maximum Heart Rate Achieved">
                  <Input type="number" data-testid="thalch-input" placeholder="e.g., 150" value={formData.thalch} onChange={(e) => handleChange('thalch', e.target.value)} min={50} max={250} className="h-12 rounded-xl" />
                </InputField>
                <InputField label="Exercise Induced Angina">
                  <Select value={formData.exang} onValueChange={(v) => handleChange('exang', v)}>
                    <SelectTrigger data-testid="exang-select" className="h-12 rounded-xl"><SelectValue placeholder="Select option" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">No</SelectItem>
                      <SelectItem value="1">Yes</SelectItem>
                    </SelectContent>
                  </Select>
                </InputField>
                <InputField label="ST Depression (Oldpeak)">
                  <Input type="number" data-testid="oldpeak-input" placeholder="e.g., 1.5" value={formData.oldpeak} onChange={(e) => handleChange('oldpeak', e.target.value)} min={0} max={10} step={0.1} className="h-12 rounded-xl" />
                </InputField>
                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(2)} data-testid="step3-back-btn" className="h-12 px-8 rounded-xl">
                    <ArrowLeft className="mr-2 w-5 h-5" /> Back
                  </Button>
                  <Button onClick={handleSubmit} disabled={!isStep3Valid || loading} data-testid="submit-prediction-btn" className="bg-teal-600 hover:bg-teal-500 h-12 px-8 rounded-xl">
                    {loading ? (
                      <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Analyzing...</span>
                    ) : (
                      <span className="flex items-center gap-2">Get Prediction <Heart className="ml-2 w-5 h-5" /></span>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default PredictionForm;