import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) { toast.error('Password must be at least 8 characters'); return; }
    setLoading(true);
    try {
      await register(name, email, password);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-xl text-slate-900">HeartGuard AI</span>
          </Link>
          <h1 className="font-heading text-3xl font-bold text-slate-900 mb-2">Create account</h1>
          <p className="text-slate-600 mb-8">Start monitoring your heart health today</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700 font-medium">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input id="name" type="text" data-testid="register-name-input" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required className="pl-11 h-12 rounded-xl border-slate-200 focus:border-slate-900" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input id="email" type="email" data-testid="register-email-input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="pl-11 h-12 rounded-xl border-slate-200 focus:border-slate-900" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700 font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input id="password" type="password" data-testid="register-password-input" placeholder="Create a strong password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="pl-11 h-12 rounded-xl border-slate-200 focus:border-slate-900" />
              </div>
              <p className="text-xs text-slate-500">Minimum 8 characters</p>
            </div>
            <Button type="submit" data-testid="register-submit-btn" disabled={loading} className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white btn-press">
              {loading ? (
                <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account...</span>
              ) : (
                <span className="flex items-center gap-2">Create Account <ArrowRight className="w-5 h-5" /></span>
              )}
            </Button>
          </form>
          <p className="mt-8 text-center text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="text-teal-600 font-medium hover:underline" data-testid="login-link">Sign in</Link>
          </p>
        </motion.div>
      </div>
      <div className="hidden lg:block flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 to-teal-900/90 z-10" />
        <img src="https://images.pexels.com/photos/7579823/pexels-photo-7579823.jpeg" alt="Medical consultation" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 z-20 flex items-center justify-center p-12">
          <div className="text-center text-white max-w-lg">
            <Heart className="w-16 h-16 mx-auto mb-8 text-teal-400" />
            <h2 className="font-heading text-3xl font-bold mb-4">AI-Powered Predictions</h2>
            <p className="text-lg text-slate-200">Using 4 machine learning models trained on medical datasets to provide accurate heart attack risk assessment.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
