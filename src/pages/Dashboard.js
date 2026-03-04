import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import HealthTips from '../components/HealthTips';
import Navbar from '../components/Navbar';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API}/api/predictions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHistory(res.data || []);
    } catch (err) { setHistory([]); }
    finally { setLoading(false); }
  };

  const getRiskColor = (level) => {
    if (!level) return 'text-gray-500 bg-gray-100';
    const l = level.toLowerCase();
    if (l.includes('critical')) return 'text-red-600 bg-red-50';
    if (l.includes('high')) return 'text-orange-600 bg-orange-50';
    if (l.includes('moderate')) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getRiskEmoji = (level) => {
    if (!level) return '💙';
    const l = level.toLowerCase();
    if (l.includes('critical')) return '🔴';
    if (l.includes('high')) return '🟠';
    if (l.includes('moderate')) return '🟡';
    return '🟢';
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* Hero Section */}
        <div className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          <div>
            <span className="bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium">
              AI Powered Heart Risk Monitoring
            </span>
            <h1 className="text-4xl font-bold text-slate-900 mt-4 mb-2">
              Welcome back, <br />
              <span className="text-teal-600">{user?.name || user?.email}</span> 👋
            </h1>
            <p className="text-slate-500 mb-2">
              Manage your heart health predictions, compare ML models, and track your personal risk history.
            </p>
          </div>

          {/* Bigger Image */}
          <div>
            <img
              src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg"
              alt="Doctor consultation"
              className="rounded-3xl shadow-lg w-full object-cover"
              style={{ height: '380px' }}
            />
          </div>
        </div>

        {/* 3 Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => navigate('/predict')}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:shadow-md hover:border-teal-200 transition-all"
          >
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">New Prediction</h3>
            <p className="text-slate-500 text-sm">Analyze your heart risk using advanced ML models.</p>
          </div>

          <div
            onClick={() => navigate('/history')}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:shadow-md hover:border-teal-200 transition-all"
          >
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">View History</h3>
            <p className="text-slate-500 text-sm">Track and review all your past heart risk predictions.</p>
          </div>

          <div
            onClick={() => navigate('/hospitals')}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:shadow-md hover:border-teal-200 transition-all"
          >
            <div className="text-4xl mb-4">🏥</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Nearby Hospitals</h3>
            <p className="text-slate-500 text-sm">Find emergency cardiac centers near your location.</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white p-5 rounded-2xl shadow-sm">
            <p className="text-teal-100 text-sm mb-1">Total Predictions</p>
            <h2 className="text-3xl font-bold">{history.length}</h2>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
            <p className="text-slate-400 text-sm mb-1">Model Accuracy</p>
            <h2 className="text-3xl font-bold text-slate-900">91.5%</h2>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
            <p className="text-slate-400 text-sm mb-1">ML Models Active</p>
            <h2 className="text-3xl font-bold text-slate-900">4</h2>
          </div>
        </div>

        {/* History + Health Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Recent Predictions */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-slate-900 text-lg">📊 Recent Predictions</h2>
              <button onClick={() => navigate('/history')} className="text-teal-600 text-sm hover:underline">
                View All →
              </button>
            </div>

            {loading ? (
              <div className="text-center py-8 text-slate-400">Loading...</div>
            ) : history.length === 0 ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-3">📋</div>
                <p className="text-slate-500 mb-4">Koi prediction nahi abhi tak!</p>
                <button
                  onClick={() => navigate('/predict')}
                  className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition text-sm"
                >
                  Pehli Prediction Karo →
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {history.slice(0, 6).map((item, index) => (
                  <div
                    key={index}
                    onClick={() => navigate(`/results/${item.id}`)}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getRiskEmoji(item.risk_level)}</span>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">
                          {item.risk_score ? `${(item.risk_score * 100).toFixed(1)}% Risk Score` : 'N/A'}
                        </p>
                        <p className="text-xs text-slate-400">
                          {item.created_at ? formatDate(item.created_at) : ''}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getRiskColor(item.risk_level)}`}>
                      {item.risk_level || 'Unknown'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Health Tips */}
          <div>
            <HealthTips riskLevel={history.length > 0 ? history[0]?.risk_level : 'low'} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;