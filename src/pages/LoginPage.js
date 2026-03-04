import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Invalid email or password');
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
          <h1 className="font-heading text-3xl font-bold text-slate-900 mb-2">Welcome back</h1>
          <p className="text-slate-600 mb-8">Enter your credentials to access your account</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input id="email" type="email" data-testid="login-email-input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="pl-11 h-12 rounded-xl border-slate-200 focus:border-slate-900" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700 font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input id="password" type="password" data-testid="login-password-input" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required className="pl-11 h-12 rounded-xl border-slate-200 focus:border-slate-900" />
              </div>
            </div>
            <Button type="submit" data-testid="login-submit-btn" disabled={loading} className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white btn-press">
              {loading ? (
                <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</span>
              ) : (
                <span className="flex items-center gap-2">Sign In <ArrowRight className="w-5 h-5" /></span>
              )}
            </Button>
          </form>
          <p className="mt-8 text-center text-slate-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-teal-600 font-medium hover:underline" data-testid="register-link">Create account</Link>
          </p>
        </motion.div>
      </div>
      <div className="hidden lg:block flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 to-teal-900/90 z-10" />
        <img src="https://images.pexels.com/photos/7579823/pexels-photo-7579823.jpeg" alt="Medical consultation" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 z-20 flex items-center justify-center p-12">
          <div className="text-center text-white max-w-lg">
            <Heart className="w-16 h-16 mx-auto mb-8 text-teal-400" />
            <h2 className="font-heading text-3xl font-bold mb-4">Your Heart Health Matters</h2>
            <p className="text-lg text-slate-200">Get AI-powered heart attack risk assessment with personalized recommendations based on latest medical research.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
