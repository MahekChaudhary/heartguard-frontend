import { Link } from 'react-router-dom';
import { Heart, LogOut, Activity, BarChart2, FileText, Home, Bot } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-xl text-slate-900">HeartGuard AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Home className="w-4 h-4" /><span>Home</span>
            </Link>
            <Link to="/literature" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <FileText className="w-4 h-4" /><span>Literature</span>
            </Link>
            <Link to="/models" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <BarChart2 className="w-4 h-4" /><span>Models</span>
            </Link>
            <Link to="/lifestyle-advisor" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Bot className="w-4 h-4" /><span>AI Advisor</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" data-testid="dashboard-nav-btn" className="gap-2">
                    <Activity className="w-4 h-4" />Dashboard
                  </Button>
                </Link>
                <Button variant="outline" data-testid="logout-btn" onClick={logout} className="gap-2 border-slate-200">
                  <LogOut className="w-4 h-4" />Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" data-testid="login-nav-btn">Sign In</Button>
                </Link>
                <Link to="/register">
                  <Button data-testid="register-nav-btn" className="bg-slate-900 hover:bg-slate-800">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
