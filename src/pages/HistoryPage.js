import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

const HistoryPage = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API}/api/predictions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHistory(res.data || []);
    } catch (err) {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level) => {
    if (!level) return 'bg-gray-100 text-gray-700';
    const l = level.toLowerCase();
    if (l.includes('critical')) return 'bg-red-100 text-red-700';
    if (l.includes('high')) return 'bg-orange-100 text-orange-700';
    if (l.includes('moderate')) return 'bg-yellow-100 text-yellow-700';
    if (l.includes('low')) return 'bg-green-100 text-green-700';
    return 'bg-blue-100 text-blue-700';
  };

  const getRiskEmoji = (level) => {
    if (!level) return '💙';
    const l = level.toLowerCase();
    if (l.includes('critical')) return '🔴';
    if (l.includes('high')) return '🟠';
    if (l.includes('moderate')) return '🟡';
    if (l.includes('low')) return '🟢';
    return '💙';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-slate-500 hover:text-slate-900 transition"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-slate-900">📊 Prediction History</h1>
        </div>

        {loading ? (
          <div className="text-center py-16 text-slate-400">Loading history...</div>
        ) : history.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border">
            <div className="text-6xl mb-4">📋</div>
            <p className="text-slate-500 mb-6 text-lg">Abhi tak koi prediction nahi ki!</p>
            <button
              onClick={() => navigate('/predict')}
              className="bg-emerald-600 text-white px-8 py-3 rounded-xl hover:bg-emerald-700 transition"
            >
              Pehli Prediction Karo →
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(`/results/${item.id}`)}
                className="bg-white border border-slate-100 rounded-2xl p-5 cursor-pointer hover:shadow-md transition flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{getRiskEmoji(item.risk_level)}</span>
                  <div>
                    <div className="font-semibold text-slate-900 text-lg">
                      {item.risk_score ? `${(item.risk_score * 100).toFixed(1)}% Risk Score` : 'N/A'}
                    </div>
                    <div className="text-slate-400 text-sm mt-1">
                      {item.created_at ? formatDate(item.created_at) : 'N/A'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${getRiskColor(item.risk_level)}`}>
                    {item.risk_level || 'Unknown'}
                  </span>
                  <span className="text-slate-300">→</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default HistoryPage;