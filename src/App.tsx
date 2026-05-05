/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  GraduationCap, 
  ChevronRight, 
  BarChart3, 
  BookOpen, 
  FileText, 
  Trophy,
  ArrowLeft,
  Sparkles,
  Loader2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeResults } from './services/gemini';
import { StudentResult, Student } from './types';
import { cn } from './lib/utils';

// Mock Data for Demo
const MOCK_RESULTS: Record<string, { student: Student, results: StudentResult[] }> = {
  "STU202401": {
    student: {
      studentId: "STU202401",
      name: "Alex Thompson",
      email: "alex.t@academia.edu",
      batch: "2024",
      department: "Computer Science"
    },
    results: [
      {
        id: "RES_001",
        studentId: "STU202401",
        semester: "Spring 2024",
        gpa: 3.85,
        updatedAt: new Date().toISOString(),
        subjects: [
          { code: "CS101", name: "Introduction to Progamming", grade: "A", score: 92, credits: 3 },
          { code: "MA201", name: "Calculus II", grade: "A-", score: 88, credits: 4 },
          { code: "PH105", name: "Physics: Mechanics", grade: "A", score: 95, credits: 4 },
          { code: "ENG102", name: "Technical Writing", grade: "B+", score: 85, credits: 3 },
          { code: "DS301", name: "Data Structures", grade: "A", score: 91, credits: 3 },
        ]
      }
    ]
  }
};

export default function App() {
  const [searchId, setSearchId] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeData, setActiveData] = useState<{ student: Student, results: StudentResult[] } | null>(null);
  const [view, setView] = useState<'landing' | 'result'>('landing');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const data = MOCK_RESULTS[searchId.toUpperCase()];
      if (data) {
        setActiveData(data);
        setView('result');
      } else {
        alert("Student ID not found. Try 'STU202401' for demo.");
      }
      setLoading(false);
    }, 1000);
  };

  const generateAIAnalysis = async () => {
    if (!activeData) return;
    setAnalyzing(true);
    const result = activeData.results[0]; // Analyze latest
    const feedback = await analyzeResults(result);
    setAnalysis(feedback);
    setAnalyzing(false);
  };

  const getGPAColor = (gpa: number) => {
    if (gpa >= 3.8) return "text-emerald-600";
    if (gpa >= 3.5) return "text-blue-600";
    if (gpa >= 3.0) return "text-amber-600";
    return "text-rose-600";
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-amber-100 selection:text-amber-900">
      <nav className="border-b border-[#EAE7E4] px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
          <div className="bg-[#1A1A1A] text-white p-1.5 rounded-lg">
            <GraduationCap size={20} />
          </div>
          <span className="font-bold tracking-tight text-xl uppercase italic">Academia</span>
        </div>
        <div className="hidden md:flex gap-8 text-[11px] font-semibold uppercase tracking-widest text-[#666]">
          <a href="#" className="hover:text-black transition-colors">Portals</a>
          <a href="#" className="hover:text-black transition-colors">Resources</a>
          <a href="#" className="hover:text-black transition-colors">Support</a>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-24">
        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center text-center space-y-12"
            >
              <div className="space-y-6 max-w-3xl">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] uppercase">
                  Your Results,<br />
                  <span className="text-amber-600">Perfectly</span> Framed.
                </h1>
                <p className="text-lg text-[#666] leading-relaxed max-w-xl mx-auto font-medium">
                  The next generation of academic achievement tracking. Enter your Student ID below to unlock your performance dashboard.
                </p>
              </div>

              <form onSubmit={handleSearch} className="w-full max-w-md relative group">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="Enter Student ID (e.g. STU202401)"
                    className="w-full bg-white border-2 border-[#1A1A1A] rounded-2xl px-6 py-5 text-lg font-bold placeholder:text-[#BBB] focus:outline-none focus:ring-4 focus:ring-amber-100 transition-all shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] group-hover:shadow-[12px_12px_0px_0px_rgba(26,26,26,1)] active:translate-x-1 active:translate-y-1 active:shadow-none"
                  />
                  <button 
                    disabled={loading}
                    className="absolute right-3 bg-[#1A1A1A] text-white p-3 rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="animate-spin" size={24} /> : <ChevronRight size={24} />}
                  </button>
                </div>
                <p className="mt-4 text-[10px] uppercase font-bold tracking-widest text-[#999]">
                  Tip: Use <span className="text-[#1A1A1A]">STU202401</span> for a demo experience
                </p>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full py-12 border-t border-[#EAE7E4] mt-12">
                {[
                  { icon: <BarChart3 />, title: "Instant Analytics", desc: "Real-time GPA calculation and visual grade breakdowns." },
                  { icon: <Sparkles />, title: "AI Feedback", desc: "Personalized study insights powered by Google Gemini." },
                  { icon: <Trophy />, title: "Achievement Map", desc: "Track your progress against departmental benchmarks." }
                ].map((feature, i) => (
                  <div key={i} className="flex flex-col items-center space-y-4 p-6 bg-white rounded-3xl border border-[#EAE7E4]">
                    <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                      {React.cloneElement(feature.icon as React.ReactElement, { size: 32 })}
                    </div>
                    <h3 className="font-bold text-xl">{feature.title}</h3>
                    <p className="text-sm text-[#666] leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <button 
                onClick={() => setView('landing')}
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#666] hover:text-black transition-colors"
              >
                <ArrowLeft size={14} /> Back to Entry
              </button>

              <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-[#1A1A1A] pb-12">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Student Profile</span>
                  <h2 className="text-5xl md:text-7xl font-black tracking-tight">{activeData?.student.name}</h2>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <FileText size={16} className="text-[#999]" />
                      <span>ID: {activeData?.student.studentId}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <BookOpen size={16} className="text-[#999]" />
                      <span>{activeData?.student.department} • Batch {activeData?.student.batch}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end text-right gap-4">
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#999]">Cumulative GPA</span>
                    <span className={cn("text-7xl font-black italic", getGPAColor(activeData?.results[0].gpa || 0))}>
                      {activeData?.results[0].gpa.toFixed(2)}
                    </span>
                  </div>
                  
                  <button 
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-[#1A1A1A] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none print:hidden"
                  >
                    Download Transcript
                  </button>

                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#666] mt-2">
                    Updated: {new Date(activeData?.results[0].updatedAt || "").toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm uppercase font-bold tracking-widest">Grades Breakdown</h3>
                    <div className="h-[1px] flex-grow mx-4 bg-[#EAE7E4]"></div>
                    <span className="text-[10px] font-medium text-[#999] italic">{activeData?.results[0].semester}</span>
                  </div>

                  <div className="overflow-hidden border border-[#1A1A1A] rounded-2xl bg-white shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-black italic">
                          <th className="px-6 py-4">Code</th>
                          <th className="px-6 py-4">Subject</th>
                          <th className="px-6 py-4 text-center">Score</th>
                          <th className="px-6 py-4 text-right">Grade</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm font-medium">
                        {activeData?.results[0].subjects.map((sub, idx) => (
                          <tr key={idx} className="border-b border-[#EAE7E4] last:border-0 hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-5 font-mono text-xs">{sub.code}</td>
                            <td className="px-6 py-5">{sub.name}</td>
                            <td className="px-6 py-5 text-center font-bold italic">{sub.score}%</td>
                            <td className="px-6 py-5 text-right font-black text-lg">{sub.grade}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm uppercase font-bold tracking-widest">Score Visualizer</h3>
                    <div className="h-[1px] flex-grow mx-4 bg-[#EAE7E4]"></div>
                  </div>

                  <div className="bg-white p-8 rounded-3xl border border-[#EAE7E4] h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activeData?.results[0].subjects}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                        <XAxis 
                          dataKey="code" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fontWeight: 700, fill: '#666' }}
                        />
                        <YAxis 
                          domain={[0, 100]} 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fontWeight: 700, fill: '#666' }}
                        />
                        <Tooltip 
                          cursor={{ fill: '#FDFCFB' }}
                          contentStyle={{ borderRadius: '16px', border: '1px solid #1A1A1A', boxShadow: '4px 4px 0px 0px rgba(26,26,26,1)' }}
                        />
                        <Bar 
                          dataKey="score" 
                          radius={[8, 8, 0, 0]}
                          barSize={40}
                        >
                          {activeData?.results[0].subjects.map((_, index) => (
                            <Cell key={index} fill={index % 2 === 0 ? '#1A1A1A' : '#F59E0B'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-[#1A1A1A] p-8 rounded-3xl text-white space-y-6 relative overflow-hidden group">
                    <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-amber-600/20 blur-[100px] pointer-events-none group-hover:bg-amber-600/40 transition-all duration-700"></div>
                    
                    <div className="relative space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-amber-600 p-2 rounded-lg">
                          <Sparkles size={18} />
                        </div>
                        <h4 className="font-bold text-xl">AI-Powered Advisor</h4>
                      </div>
                      
                      {!analysis && !analyzing ? (
                        <>
                          <p className="text-sm text-slate-300 leading-relaxed font-medium">
                            Ready to deep dive? Our academic AI can analyze your current standing and provide actionable tips for the next semester.
                          </p>
                          <button 
                            onClick={generateAIAnalysis}
                            className="bg-white text-black px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-amber-600 hover:text-white transition-all transform active:scale-95"
                          >
                            Generate Performance Insight
                          </button>
                        </>
                      ) : analyzing ? (
                        <div className="flex flex-col items-center py-8 space-y-4">
                          <Loader2 className="animate-spin text-amber-600" size={32} />
                          <p className="text-xs uppercase font-bold tracking-[0.2em] text-[#999]">Analyzing Academic Metrics...</p>
                        </div>
                      ) : (
                        <div className="prose prose-invert prose-sm max-w-none prose-headings:font-black prose-p:text-slate-300 prose-strong:text-amber-500 whitespace-pre-wrap font-medium">
                          {analysis}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-[#EAE7E4] py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 grayscale opacity-50">
            <div className="bg-[#1A1A1A] text-white p-1 rounded">
              <GraduationCap size={16} />
            </div>
            <span className="font-bold tracking-tight uppercase text-sm">Academia Results Portal</span>
          </div>
          <p className="text-[10px] items-center gap-1 font-bold uppercase tracking-widest text-[#999]">
            © 2026 Academia Educational Systems. All certificates are digitally verified.
          </p>
        </div>
      </footer>
    </div>
  );
}
