import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, BookOpen, Users, Calendar, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import Navbar from '../components/Navbar';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const MetricBadge = ({ label, value, color }) => (
  <div className={`px-3 py-2 rounded-lg ${color}`}>
    <div className="text-xs opacity-75">{label}</div>
    <div className="font-semibold">{value}%</div>
  </div>
);

const LiteratureReview = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const response = await axios.get(`${API}/research-papers`);
        setPapers(response.data);
      } catch (error) {
        console.error('Failed to fetch papers:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPapers();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50" data-testid="literature-page">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-blue-500 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Literature Review & Comparative Analysis</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Research papers on heart attack prediction using machine learning techniques (2020-2024)</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12 rounded-2xl overflow-hidden shadow-xl">
          <img src="https://images.pexels.com/photos/9574341/pexels-photo-9574341.jpeg" alt="Research laboratory" className="w-full h-64 object-cover" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="border-slate-100 shadow-sm"><CardContent className="p-4 text-center"><FileText className="w-8 h-8 text-blue-500 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-slate-900">{papers.length}</div><div className="text-sm text-slate-500">Research Papers</div></CardContent></Card>
          <Card className="border-slate-100 shadow-sm"><CardContent className="p-4 text-center"><Target className="w-8 h-8 text-green-500 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-slate-900">92.3%</div><div className="text-sm text-slate-500">Highest Accuracy</div></CardContent></Card>
          <Card className="border-slate-100 shadow-sm"><CardContent className="p-4 text-center"><Users className="w-8 h-8 text-purple-500 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-slate-900">21</div><div className="text-sm text-slate-500">Researchers</div></CardContent></Card>
          <Card className="border-slate-100 shadow-sm"><CardContent className="p-4 text-center"><Calendar className="w-8 h-8 text-orange-500 mx-auto mb-2" /><div className="font-heading text-2xl font-bold text-slate-900">2020-24</div><div className="text-sm text-slate-500">Year Range</div></CardContent></Card>
        </motion.div>

        {loading ? (
          <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto"></div></div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Accordion type="single" collapsible className="space-y-4">
              {papers.map((paper, index) => (
                <AccordionItem key={paper.id} value={paper.id} className="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-slate-50" data-testid={`paper-${index}`}>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="text-xs">{paper.year}</Badge>
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">{paper.methodology.split(' ')[0]}</Badge>
                      </div>
                      <h3 className="font-heading font-semibold text-slate-900 text-lg">{paper.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{paper.authors}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">Methodology</h4>
                        <p className="text-slate-600 text-sm">{paper.methodology}</p>
                        <h4 className="font-semibold text-slate-900 mt-4 mb-2">Dataset</h4>
                        <p className="text-slate-600 text-sm">{paper.dataset}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-3">Performance Metrics</h4>
                        <div className="grid grid-cols-2 gap-3">
                          <MetricBadge label="Accuracy" value={paper.accuracy} color="bg-green-50 text-green-700" />
                          <MetricBadge label="Precision" value={paper.precision} color="bg-blue-50 text-blue-700" />
                          <MetricBadge label="Recall" value={paper.recall} color="bg-purple-50 text-purple-700" />
                          <MetricBadge label="F1-Score" value={paper.f1_score} color="bg-orange-50 text-orange-700" />
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 rounded-lg bg-slate-50">
                      <h4 className="font-semibold text-slate-900 mb-2">Key Findings</h4>
                      <p className="text-slate-600 text-sm">{paper.key_findings}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-12">
          <Card className="border-slate-100 shadow-sm overflow-hidden">
            <CardHeader><CardTitle className="font-heading">Comparative Analysis Summary</CardTitle></CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Paper</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Year</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Method</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-900">Accuracy</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-900">Precision</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-900">Recall</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {papers.map((paper) => (
                      <tr key={paper.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-slate-600 max-w-xs truncate">{paper.title}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{paper.year}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{paper.methodology.split(' ')[0]}</td>
                        <td className="px-4 py-3 text-center"><span className={`font-semibold ${paper.accuracy >= 90 ? 'text-green-600' : paper.accuracy >= 85 ? 'text-blue-600' : 'text-slate-600'}`}>{paper.accuracy}%</span></td>
                        <td className="px-4 py-3 text-center text-sm text-slate-600">{paper.precision}%</td>
                        <td className="px-4 py-3 text-center text-sm text-slate-600">{paper.recall}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default LiteratureReview;
