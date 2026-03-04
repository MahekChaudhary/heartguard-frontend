import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

const KB = {
  diet: {
    low:      { title: "🥗 Diet Tips — Low Risk", points: ["Maintain healthy eating habits — they are working!", "Aim for 5 servings of fruits and vegetables daily.", "Choose whole grains (oats, brown rice) over refined carbs.", "Include fatty fish like salmon twice a week for Omega-3s.", "Limit sodium to under 2,300mg/day.", "Snack on walnuts or almonds for healthy cholesterol."], followUp: "Want a sample heart-healthy meal plan? 🍽️" },
    moderate: { title: "🥗 Diet Adjustments — Moderate Risk", points: ["Swap butter for olive oil, full-fat dairy for low-fat.", "Cut processed foods high in hidden sodium and trans fats.", "Add soluble fiber: oats, beans, lentils lower LDL.", "Limit red meat to once or twice per week.", "Avoid sugary drinks — replace with water or green tea.", "Try the Mediterranean diet — reduces cardiac risk by 30%."], followUp: "Want foods to avoid based on your cholesterol? 🫀" },
    high:     { title: "🥗 Critical Diet Changes — High Risk", points: ["Eliminate trans fats — check for 'partially hydrogenated oils'.", "Avoid egg yolks, organ meats, full-fat cheese.", "Follow a DASH diet plan to lower blood pressure.", "Eat heart-protective foods: berries, leafy greens, garlic.", "Reduce sodium to under 1,500mg/day.", "Consider plant-based eating — 32% reduction in heart disease.", "Track food with MyFitnessPal."], followUp: "Want a full 7-day DASH diet plan? 📋" },
    critical: { title: "🥗 Emergency Diet — Critical Risk", points: ["Consult a registered dietitian immediately.", "Zero tolerance for trans fats and processed meats.", "No more than 200mg dietary cholesterol daily.", "Eat 5-6 small meals to avoid blood pressure spikes.", "Discuss Omega-3 supplementation with your doctor.", "Strictly avoid alcohol at this risk level.", "Work with a cardiac rehabilitation nutritionist."], followUp: "Shall I explain DASH vs Mediterranean diet? 🩺" },
  },
  exercise: {
    low:      { title: "🏃 Exercise Plan — Low Risk", points: ["Maintain 150 minutes of moderate exercise per week.", "Mix cardio with strength training 2x/week.", "Try HIIT workouts for heart efficiency.", "Target 50-70% of max heart rate during cardio.", "Avoid sitting more than 1 hour — take movement breaks.", "Consider yoga or Pilates for flexibility."], followUp: "Want a weekly workout schedule? 💪" },
    moderate: { title: "🏃 Exercise Plan — Moderate Risk", points: ["Start with 30 minutes of brisk walking 5 days/week.", "Build up gradually — no sudden intense exercise.", "Swimming: low-impact, full-body cardio.", "Aim for 8,000-10,000 steps daily.", "After 4 weeks add light resistance training.", "Always warm up 5 minutes and cool down.", "Get a stress test before vigorous exercise."], followUp: "Want a beginner 4-week walking program? 🗓️" },
    high:     { title: "🏃 Safe Exercise — High Risk", points: ["Get medical clearance before any new exercise.", "Start with just 10-15 minutes of gentle walking daily.", "Keep heart rate below 60% of max (220 minus your age).", "Exercise with a partner or in supervised programs.", "Stop immediately if chest pain or dizziness occurs.", "Avoid heavy lifting or sprinting.", "Water aerobics is ideal for you."], followUp: "Want to know about cardiac rehabilitation? 🏥" },
    critical: { title: "🏃 Exercise Safety — Critical Risk", points: ["Do NOT exercise without direct medical supervision.", "Cardiac rehabilitation is strongly recommended.", "Only 5-minute gentle walks — after doctor approval.", "Avoid activities that raise heart rate until cleared.", "Focus on breathing exercises and gentle stretching only.", "Stop any activity if symptoms develop.", "Ask your cardiologist about cardiac rehab referral."], followUp: "Would you like to know what cardiac rehab looks like? 🏥" },
  },
  sleep: {
    low:      { title: "😴 Sleep Tips — Low Risk", points: ["Maintain 7-9 hours of quality sleep nightly.", "Keep a consistent sleep schedule even on weekends.", "Keep bedroom cool (65-68°F), dark, and quiet.", "Avoid screens 1 hour before bed.", "Avoid caffeine after 2 PM.", "Good sleep reduces heart disease inflammation markers."], followUp: "Want tips for a perfect pre-sleep routine? 🌙" },
    moderate: { title: "😴 Sleep and Heart Risk — Moderate", points: ["Under 6 hours sleep doubles heart disease risk.", "Get screened for sleep apnea — a major cardiac risk driver.", "Wind-down routine: dim lights, no work, light stretching.", "Avoid heavy meals within 3 hours of bedtime.", "Naps under 20 minutes are fine.", "Magnesium-rich foods improve sleep quality."], followUp: "Want a 7-day sleep improvement challenge? 💤" },
    high:     { title: "😴 Sleep is Critical — High Risk", points: ["Poor sleep and high cardiac risk are a dangerous cycle.", "Sleep apnea screening is urgent.", "Set a hard bedtime of 10 PM.", "Use white noise or earplugs if needed.", "Avoid alcohol before bed.", "Practice 4-7-8 breathing before sleep.", "Consider a wearable sleep tracker."], followUp: "Want to understand how sleep apnea affects heart risk? 🫁" },
    critical: { title: "😴 Sleep Management — Critical Risk", points: ["Sleep disorders at critical risk require immediate attention.", "Request a sleep study from your doctor.", "CPAP therapy can reduce cardiac events by 40%.", "No work or stress triggers in your sleep environment.", "Keep a sleep diary for your cardiologist.", "Side sleeping reduces apnea severity."], followUp: "Want questions to ask your doctor about sleep? 🩺" },
  },
  stress: {
    low:      { title: "🧘 Stress Management — Low Risk", points: ["Chronic stress is a silent heart disease driver.", "Practice 10 minutes of mindfulness meditation daily.", "Schedule regular digital detox days.", "Maintain social connections — loneliness raises cardiac risk 30%.", "Exercise is the most powerful stress reducer.", "Journal 5 minutes each evening to lower cortisol."], followUp: "Want a simple daily stress-management routine? 🌿" },
    moderate: { title: "🧘 Stress Reduction — Moderate Risk", points: ["Chronic stress raises blood pressure and inflammation.", "Try box breathing: 4s in, 4 hold, 4 out, 4 hold. 5x daily.", "Identify your top 3 stressors and make action plans.", "Take 5-minute breaks every hour at your desk.", "Reduce caffeine — it amplifies stress response.", "Consider CBT therapy if stress feels unmanageable.", "Spend 20 minutes outdoors daily."], followUp: "Want a 14-day stress detox plan? 🗓️" },
    high:     { title: "🧘 Urgent Stress Management — High Risk", points: ["Stress at high risk directly triggers cardiac events.", "Consider speaking with a therapist.", "Practice progressive muscle relaxation daily.", "Eliminate optional stressors from your life.", "Gentle yoga reduces cortisol and blood pressure.", "Build a support network around you.", "Ask your doctor about medication if needed."], followUp: "Would you like a guided daily relaxation protocol? 🌸" },
    critical: { title: "🧘 Stress Control — Critical Risk", points: ["Acute stress at critical risk can trigger heart attacks.", "Seek professional psychological support immediately.", "Avoid all high-stress situations where possible.", "Practice diaphragmatic breathing 3x daily.", "Discuss anxiety medication with your doctor.", "Do one calming activity for 30 min daily.", "Report all psychological symptoms to your cardiologist."], followUp: "Would you like a simplified calm-down protocol? 🕊️" },
  },
  smoking: {
    low:      { title: "🚭 Smoking and Heart Health", points: ["Not smoking is one of the best decisions for your heart!", "Avoid second-hand smoke — 30% of same cardiac risks.", "If you vape, consider quitting — linked to cardiac inflammation."], followUp: "Want to know how smoking affects your 14 risk factors? 📊" },
    moderate: { title: "🚭 Quit Smoking — Most Impactful Action", points: ["Smoking is the most modifiable heart disease risk factor.", "Quitting cuts your heart disease risk in half.", "Nicotine replacement therapy doubles quit success rates.", "Set a quit date within 2 weeks.", "Download the Smoke Free app.", "Avoid smoking triggers."], followUp: "Want a 30-day quit smoking plan? 📅" },
    high:     { title: "🚭 Quit Smoking — Non-Negotiable at High Risk", points: ["Continuing to smoke at high cardiac risk is extremely dangerous.", "Ask your doctor about Varenicline — highly effective.", "Combine behavioral therapy with medication.", "Every cigarette spikes blood pressure and promotes clots.", "Join a structured quit program.", "Replace smoking urge with a 5-minute walk."], followUp: "Want to know how each cigarette affects your heart? 🫀" },
    critical: { title: "🚭 Stop Smoking Immediately — Critical Risk", points: ["Smoking at critical risk can be fatal — this is urgent.", "Speak with your cardiologist today about quit medications.", "Even cutting down improves outcomes.", "Nicotine patches are safer than smoking.", "Avoid other smokers — second-hand smoke is dangerous.", "Track your quit progress with your medical team."], followUp: "Want the 24-hour action plan to start quitting? ⚡" },
  },
  plan: {
    low:      { title: "📅 7-Day Plan — Low Risk", points: ["Day 1 — Remove trans fats and processed snacks from home.", "Day 2 — Start a 30-minute morning walk routine.", "Day 3 — Cook one new heart-healthy recipe.", "Day 4 — Set a consistent bedtime and stick to it.", "Day 5 — Identify your top stressor and write an action plan.", "Day 6 — Schedule quality time with friends or family.", "Day 7 — Review your week and book your annual checkup."], followUp: "Want to turn this into a 30-day challenge? 🏆" },
    moderate: { title: "📅 Urgent 7-Day Plan — Moderate Risk", points: ["Day 1 — Book a GP appointment. Bring your HeartGuard AI report.", "Day 2 — Remove high-sodium foods. Stock up on fruits and vegetables.", "Day 3 — Begin 20-minute daily walks.", "Day 4 — Set a 10:30 PM bedtime. No screens after 9:30 PM.", "Day 5 — Cancel one non-essential stressful commitment.", "Day 6 — Cook 3 heart-healthy meals at home.", "Day 7 — Measure weight and blood pressure for your doctor."], followUp: "Would you like the Week 2 continuation plan? 📊" },
    high:     { title: "📅 7-Day Medical Action Plan — High Risk", points: ["Day 1 — Book a cardiologist TODAY. Show your prediction results.", "Day 2 — Stop smoking immediately if applicable.", "Day 3 — Begin DASH diet — eliminate processed meats and salty foods.", "Day 4 — Gentle exercise only: 10-minute slow walk.", "Day 5 — Start 10-minute guided meditation daily.", "Day 6 — Tell a family member about your risk.", "Day 7 — Review all medications with your doctor."], followUp: "Want the medical checklist for your cardiologist? 📋" },
    critical: { title: "📅 Emergency Action Plan — Critical Risk", points: ["TODAY — Contact your doctor or go to urgent care NOW.", "TODAY — Stop smoking, alcohol, and all processed food.", "Day 1 — Measure blood pressure. If over 180/120 go to ER.", "Day 2 — Begin strict DASH diet with family support.", "Day 3 — Full rest. No exertion until medically cleared.", "Day 4 — Attend all appointments. Bring a family member.", "Day 5-7 — Medical compliance, rest, and stress reduction only."], followUp: "Would you like the emergency warning signs to never ignore? 🚨" },
  },
  default: {
    low:      ["Your risk is low — maintain your heart health long-term.", "Focus on: regular exercise, balanced diet, and good sleep.", "Annual checkups are sufficient at your risk level!", "Ask me about **diet**, **exercise**, **sleep**, **stress**, **smoking**, or **7-day plan**. 💬"],
    moderate: ["Moderate risk — lifestyle changes make a big difference.", "Key areas: improve diet, increase activity, manage stress.", "See a doctor within a month with your HeartGuard AI results.", "Ask me about **diet**, **exercise**, **sleep**, **stress**, **smoking**, or **7-day plan**. 💬"],
    high:     ["High risk — urgent lifestyle changes AND medical consultation needed.", "Many high-risk patients reverse their trajectory — act now.", "Priority: doctor first, then diet, then gentle exercise.", "Ask me about **diet**, **exercise**, **sleep**, **stress**, **smoking**, or **urgent plan**. 💬"],
    critical: ["Critical risk — please seek medical attention soon.", "Lifestyle changes at this level need medical supervision.", "I am here to guide you, but your cardiologist must lead.", "Ask me about **diet**, **exercise**, **sleep**, **stress**, **smoking**, or **emergency plan**. 💬"],
  },
};

const TOPICS = [
  { keys: ["diet","food","eat","meal","nutrition","cholesterol","fruit","vegetable","fish","fat","sodium","salt","sugar"], topic: "diet" },
  { keys: ["exercise","workout","walk","run","gym","fitness","sport","activity","cardio","train","swim"], topic: "exercise" },
  { keys: ["sleep","rest","insomnia","tired","fatigue","nap","bedtime","apnea","snore"], topic: "sleep" },
  { keys: ["stress","anxiety","relax","meditat","mental","breathe","calm","worry","pressure"], topic: "stress" },
  { keys: ["smok","cigarette","tobacco","nicotine","quit","vape"], topic: "smoking" },
  { keys: ["plan","schedule","week","day","routine","program","start","begin","action","today"], topic: "plan" },
];

const getResponse = (text, riskLevel) => {
  const t = text.toLowerCase();
  const risk = (riskLevel || "low").toLowerCase();
  const match = TOPICS.find(({ keys }) => keys.some((k) => t.includes(k)));
  if (!match) return { title: "💬 How can I help?", points: KB.default[risk] || KB.default.low, followUp: null, isDefault: true };
  return { ...(KB[match.topic]?.[risk] || KB[match.topic]?.low), isDefault: false };
};

const CHIPS = [
  { e: "🥗", l: "Diet tips" }, { e: "🏃", l: "Exercise plan" },
  { e: "😴", l: "Sleep advice" }, { e: "🧘", l: "Stress management" },
  { e: "🚭", l: "Quit smoking" }, { e: "📅", l: "7-day plan" },
];

const pause = () => new Promise((r) => setTimeout(r, 800 + Math.random() * 400));

const Bubble = ({ title, points, followUp, isDefault }) => (
  <div className="space-y-2">
    {title && <p className="font-semibold text-slate-800 text-sm">{title}</p>}
    <div className="space-y-1.5">
      {points.map((p, i) => (
        <div key={i} className="flex items-start gap-2">
          {!isDefault && (
            <span className="w-5 h-5 rounded-full bg-teal-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
          )}
          <p className="text-sm text-slate-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }} />
        </div>
      ))}
    </div>
    {followUp && <p className="text-sm text-teal-600 italic mt-2 pt-2 border-t border-slate-100">{followUp}</p>}
  </div>
);

const RS = {
  low:      { badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-400" },
  moderate: { badge: "bg-amber-100 text-amber-700",    dot: "bg-amber-400"   },
  high:     { badge: "bg-orange-100 text-orange-700",  dot: "bg-orange-500"  },
  critical: { badge: "bg-red-100 text-red-700",        dot: "bg-red-500"     },
};

export default function LifestyleAdvisorStatic() {
  const [msgs, setMsgs]           = useState([{ role: "assistant", id: 1, structured: false, text: "Hello! 👋 I am your **AI Lifestyle Advisor**.\n\nI provide expert heart health guidance on diet, exercise, sleep, stress and more.\n\nWhat would you like guidance on today?" }]);
  const [input, setInput]         = useState("");
  const [typing, setTyping]       = useState(false);
  const [pred, setPred]           = useState(null);
  const [showChips, setShowChips] = useState(true);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const res = await axios.get("http://localhost:8000/api/predictions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data?.length > 0) {
          const p = res.data[0];
          setPred(p);
          setMsgs([{ role: "assistant", id: 1, structured: false,
            text: `Hello! 👋 I am your **AI Lifestyle Advisor**.\n\nI can see your latest result — **${p.risk_level} Risk** (${p.risk_score}%). All advice is tailored to your health profile.\n\nWhat would you like guidance on today?`
          }]);
        }
      } catch (e) { console.log("Prediction fetch error:", e.message); }
    })();
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const send = async (override) => {
    const text = (override || input).trim();
    if (!text || typing) return;
    setMsgs((p) => [...p, { role: "user", id: Date.now(), text }]);
    setInput(""); setTyping(true); setShowChips(false);
    await pause();
    const resp = getResponse(text, pred?.risk_level);
    setMsgs((p) => [...p, { role: "assistant", id: Date.now(), structured: true, ...resp }]);
    setTyping(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const onKey = (e) => { if (e.key === "Enter") { e.preventDefault(); send(); } };
  const reset = () => { setMsgs((p) => [p[0]]); setShowChips(true); };
  const rs = RS[pred?.risk_level?.toLowerCase()] || { badge: "bg-slate-100 text-slate-600", dot: "bg-slate-400" };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#f0f4f8" }}>
      <Navbar />

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)} }
        @keyframes blink  { 0%,80%,100%{opacity:.3;transform:scale(.8)}40%{opacity:1;transform:scale(1)} }
        @keyframes float1 { 0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-18px) rotate(5deg)} }
        @keyframes float2 { 0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-12px) rotate(-4deg)} }
        @keyframes float3 { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-20px)} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:.4} 100%{transform:scale(1.6);opacity:0} }
        .ma  { animation: fadeUp .3s ease forwards; }
        .db  { animation: blink 1.4s ease-in-out infinite; }
        .f1  { animation: float1 6s ease-in-out infinite; }
        .f2  { animation: float2 8s ease-in-out infinite; }
        .f3  { animation: float3 7s ease-in-out infinite; }
        .pr  { animation: pulse-ring 2s ease-out infinite; }
      `}</style>

      {/* ── Decorative Background ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        {/* Large soft gradient blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 f1"
          style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }} />
        <div className="absolute top-20 -right-24 w-80 h-80 rounded-full opacity-15 f2"
          style={{ background: "radial-gradient(circle, #14b8a6, transparent 70%)" }} />
        <div className="absolute bottom-20 left-1/4 w-64 h-64 rounded-full opacity-10 f3"
          style={{ background: "radial-gradient(circle, #0d9488, transparent 70%)" }} />
        <div className="absolute -bottom-16 -right-16 w-72 h-72 rounded-full opacity-15 f1"
          style={{ background: "radial-gradient(circle, #5eead4, transparent 70%)" }} />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `linear-gradient(rgba(13,148,136,0.06) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(13,148,136,0.06) 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }} />

        {/* Floating medical icons */}
        <div className="absolute top-32 left-16 opacity-8 f2">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="1" opacity="0.15">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <div className="absolute top-1/3 right-20 opacity-8 f1">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="1" opacity="0.12">
            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </div>
        <div className="absolute bottom-1/3 left-20 opacity-8 f3">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="1" opacity="0.12">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
          </svg>
        </div>
        <div className="absolute top-2/3 right-1/4 f2">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="1" opacity="0.10">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
          </svg>
        </div>

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-px h-full opacity-10"
          style={{ background: "linear-gradient(to bottom, transparent, #0d9488 30%, #0d9488 70%, transparent)" }} />
      </div>

      {/* ── Main Content ── */}
      <div className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 flex flex-col gap-5 relative" style={{ zIndex: 1 }}>

        {/* ── Professional Header ── */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {/* Pulse indicator instead of icon */}
              <div className="relative flex items-center justify-center w-3 h-3">
                <div className="w-3 h-3 rounded-full bg-teal-500 pr" />
                <div className="absolute w-3 h-3 rounded-full bg-teal-400" />
              </div>
              <span className="text-xs font-semibold text-teal-600 uppercase tracking-widest">Live Advisory</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-800 leading-tight tracking-tight">
              AI Lifestyle Advisor
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              Personalized heart health guidance based on your clinical profile
            </p>
          </div>

          {msgs.length > 1 && (
            <button onClick={reset}
              className="text-xs text-slate-500 hover:text-teal-600 border border-slate-200 hover:border-teal-300 bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center gap-2 transition-all shadow-sm">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              New Chat
            </button>
          )}
        </div>

        {/* ── Health Profile Banner ── */}
        {pred && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100 shadow-sm px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Health Profile · Advice tailored to you</p>
                <p className="text-sm font-semibold text-slate-700">
                  Age {pred.age} · Risk Score {pred.risk_score}% · Cholesterol {pred.chol} mg/dl
                </p>
              </div>
            </div>
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 ${rs.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${rs.dot}`} />
              {pred.risk_level} Risk
            </span>
          </div>
        )}

        {/* ── Chat Window ── */}
        <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-slate-100 shadow-lg flex flex-col overflow-hidden"
          style={{ height: "540px" }}>

          {/* Chat header bar */}
          <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-2.5 bg-white/60">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400 opacity-70" />
              <div className="w-3 h-3 rounded-full bg-amber-400 opacity-70" />
              <div className="w-3 h-3 rounded-full bg-emerald-400 opacity-70" />
            </div>
            <span className="text-xs text-slate-400 font-medium ml-1">Heart Health Assistant</span>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs text-slate-400">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4"
            style={{ scrollbarWidth: "thin", scrollbarColor: "#e2e8f0 transparent" }}>
            {msgs.map((m) => (
              <div key={m.id} className={`flex items-end gap-3 ma ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                {/* Avatar — no icon, just initials/letter style */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm ${
                  m.role === "user"
                    ? "bg-slate-700 text-white"
                    : "bg-gradient-to-br from-teal-500 to-teal-700 text-white"
                }`}>
                  {m.role === "user" ? "You" : "AI"}
                </div>
                <div className={`max-w-xs md:max-w-lg rounded-2xl px-5 py-4 shadow-sm ${
                  m.role === "user"
                    ? "bg-gradient-to-br from-teal-500 to-teal-600 rounded-br-sm"
                    : "bg-white border border-slate-100 rounded-bl-sm"
                }`}>
                  {m.role === "user" ? (
                    <p className="text-sm text-white leading-relaxed">{m.text}</p>
                  ) : m.structured ? (
                    <Bubble title={m.title} points={m.points} followUp={m.followUp} isDefault={m.isDefault} />
                  ) : (
                    <p className="text-sm text-slate-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: m.text?.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }} />
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-end gap-3 ma">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-xs font-bold text-white shadow-sm">AI</div>
                <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm">
                  <div className="flex gap-1.5 items-center h-5">
                    {[0, 0.2, 0.4].map((d, i) => (
                      <span key={i} className="w-2 h-2 rounded-full bg-teal-400 db" style={{ animationDelay: `${d}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick chips */}
          {showChips && msgs.length <= 1 && (
            <div className="border-t border-slate-100 px-5 py-4 bg-slate-50/50">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-3">
                Select a topic to get started
              </p>
              <div className="flex flex-wrap gap-2">
                {CHIPS.map((c) => (
                  <button key={c.l} onClick={() => send(c.l)}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700 text-slate-600 text-sm transition-all shadow-sm active:scale-95">
                    <span>{c.e}</span><span>{c.l}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input bar */}
          <div className="border-t border-slate-100 px-4 py-4 bg-white/60">
            <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-100 transition-all shadow-sm">
              <input ref={inputRef} type="text" value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                placeholder="Ask about diet, exercise, sleep, stress management..."
                className="flex-1 bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none"
                disabled={typing} />
              <button onClick={() => send()} disabled={!input.trim() || typing}
                className="w-9 h-9 rounded-xl bg-teal-500 hover:bg-teal-600 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all active:scale-95 shadow-sm flex-shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}