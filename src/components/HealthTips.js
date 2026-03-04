import React, { useState, useEffect } from 'react';

const tipsByRisk = {
  low: [
    {
      icon: '🏃',
      title: 'Stay Physically Active',
      tip: 'Aim for at least 30 minutes of brisk walking or light cardio every day. Regular physical activity strengthens your heart muscle, improves circulation, and reduces the risk of cardiovascular disease significantly.',
    },
    {
      icon: '🥗',
      title: 'Eat More Greens',
      tip: 'Include leafy vegetables like spinach, kale, and broccoli in your daily diet. These are rich in antioxidants, fiber, and essential vitamins that support heart health and help lower bad cholesterol levels.',
    },
    {
      icon: '💧',
      title: 'Stay Well Hydrated',
      tip: 'Drink at least 8 glasses of water every day. Proper hydration helps your heart pump blood more efficiently, prevents blood thickening, and supports healthy blood pressure regulation throughout the day.',
    },
    {
      icon: '😴',
      title: 'Prioritize Quality Sleep',
      tip: 'Get 7 to 8 hours of uninterrupted sleep every night. Poor sleep is linked to high blood pressure, obesity, and increased heart disease risk. A consistent sleep schedule supports heart rhythm and overall cardiovascular health.',
    },
    {
      icon: '🧘',
      title: 'Practice Daily Meditation',
      tip: 'Spend 10 to 15 minutes each day on deep breathing or mindfulness meditation. Chronic stress raises cortisol levels which can damage arteries over time. Meditation reduces stress hormones and lowers resting heart rate.',
    },
    {
      icon: '🚭',
      title: 'Avoid Smoking Completely',
      tip: 'Smoking is one of the leading causes of heart disease. It damages blood vessel walls, reduces oxygen in blood, and causes dangerous plaque buildup in arteries. Quitting smoking immediately lowers your cardiovascular risk.',
    },
    {
      icon: '🍎',
      title: 'Eat Fresh Fruits Daily',
      tip: 'Consume at least 2 to 3 servings of fresh fruits every day. Fruits like apples, berries, and oranges are packed with antioxidants, potassium, and fiber that actively protect the heart and reduce inflammation.',
    },
  ],
  moderate: [
    {
      icon: '⚠️',
      title: 'Monitor Blood Pressure Weekly',
      tip: 'Check and record your blood pressure at least once a week. High blood pressure (above 130/80 mmHg) silently damages arteries and increases the risk of heart attack and stroke. Early detection allows timely intervention.',
    },
    {
      icon: '🏥',
      title: 'Schedule Regular Doctor Visits',
      tip: 'Visit your doctor every 3 months for a full cardiovascular checkup. Regular monitoring of blood pressure, cholesterol, and blood sugar helps detect early warning signs and allows your doctor to adjust your treatment plan.',
    },
    {
      icon: '🧂',
      title: 'Reduce Salt Intake',
      tip: 'Limit your daily sodium intake to less than 2,000 mg per day. Excess salt causes water retention and raises blood pressure, putting extra strain on the heart. Avoid processed foods, pickles, and salty snacks.',
    },
    {
      icon: '🏊',
      title: 'Choose Low-Impact Exercise',
      tip: 'Engage in low-impact activities like swimming, cycling, or yoga for 30 minutes daily. These exercises improve cardiovascular fitness without putting excessive stress on your heart, joints, or blood pressure.',
    },
    {
      icon: '🍔',
      title: 'Avoid Junk and Fried Foods',
      tip: 'Eliminate fast food, fried items, and trans fats from your diet. These foods raise LDL (bad) cholesterol, cause arterial inflammation, and contribute to dangerous plaque buildup that can lead to heart attacks.',
    },
    {
      icon: '📊',
      title: 'Track Your Cholesterol Levels',
      tip: 'Get a complete lipid panel test every 6 months. Aim for LDL below 100 mg/dL and HDL above 60 mg/dL. High cholesterol is a silent risk factor that, if left untreated, greatly increases your chance of a cardiac event.',
    },
    {
      icon: '🫀',
      title: 'Recognize Heart Warning Signs',
      tip: 'Learn to identify symptoms like chest tightness, shortness of breath, dizziness, or pain radiating to the left arm. These are classic warning signs of a cardiac event. Seek emergency medical care immediately if any occur.',
    },
  ],
  high: [
    {
      icon: '🚨',
      title: 'See a Cardiologist This Week',
      tip: 'Your risk level is high — do not delay. Book an appointment with a cardiologist within the next few days for a thorough cardiac evaluation including ECG, echocardiogram, and stress testing to assess your heart condition.',
    },
    {
      icon: '💊',
      title: 'Take All Prescribed Medications',
      tip: 'Never skip or self-discontinue your heart medications. Whether it is blood pressure pills, statins, or blood thinners — consistency is critical. Missing doses can cause sudden spikes in blood pressure or dangerous cardiac events.',
    },
    {
      icon: '📵',
      title: 'Minimize Stress and Anxiety',
      tip: 'Avoid high-pressure situations, arguments, and emotional stress as much as possible. Stress triggers adrenaline release which raises heart rate and blood pressure. Practice relaxation techniques and delegate stressful tasks.',
    },
    {
      icon: '🏃',
      title: 'Avoid Heavy Physical Exertion',
      tip: 'Do not engage in heavy lifting, intense workouts, or strenuous physical activity without medical clearance. Overexertion at a high cardiac risk level can trigger dangerous arrhythmias or a heart attack. Only do light walking.',
    },
    {
      icon: '🚑',
      title: 'Save Emergency Numbers Now',
      tip: 'Save 108 (Ambulance) and 102 (Emergency) on speed dial on your phone and inform your family members. In a cardiac emergency, every second counts. Being prepared can mean the difference between life and death.',
    },
    {
      icon: '👨‍👩‍👧',
      title: 'Inform Your Family Members',
      tip: 'Make sure your close family members are fully aware of your heart condition, current medications, and emergency protocol. They should know CPR basics and when to call for emergency help if you are unable to do so yourself.',
    },
    {
      icon: '🛏️',
      title: 'Rest and Recover Properly',
      tip: 'Ensure you get at least 8 hours of sleep and take adequate rest throughout the day. Avoid late nights and physically demanding routines. Rest allows your heart to recover and reduces the strain on your cardiovascular system.',
    },
  ],
  critical: [
    {
      icon: '🆘',
      title: 'URGENT: See a Doctor Today',
      tip: 'Your heart risk score is critically high. This is a medical emergency situation. Please see a cardiologist or visit the nearest hospital emergency department today without any further delay. Do not ignore this warning.',
    },
    {
      icon: '📞',
      title: 'Keep Emergency Services Ready',
      tip: 'Save 108 (Ambulance) and 102 on speed dial immediately. Inform at least two family members or neighbors about your condition so they can act quickly in case of a sudden cardiac episode while you are alone.',
    },
    {
      icon: '💊',
      title: 'Never Miss Heart Medications',
      tip: 'Your prescribed heart medications are life-saving at this stage. Never skip a dose under any circumstance. If you experience side effects, consult your doctor immediately for alternatives — do not stop medications on your own.',
    },
    {
      icon: '🛑',
      title: 'Stop Smoking and Alcohol Now',
      tip: 'Both smoking and alcohol consumption are extremely dangerous at a critical cardiac risk level. They cause immediate stress on the heart, raise blood pressure, and trigger arrhythmias. Stop both completely and permanently.',
    },
    {
      icon: '🏡',
      title: 'Limit Physical Activity',
      tip: 'Avoid all forms of physical exertion until you receive medical clearance from your cardiologist. Even moderate activity can be dangerous at this risk level. Stay at home, rest, and let your body stabilize under medical supervision.',
    },
    {
      icon: '👁️',
      title: 'Watch for Emergency Symptoms',
      tip: 'If you experience sudden chest pain, tightness, pain in the left arm or jaw, cold sweat, nausea, or sudden breathlessness — call 108 immediately. These are signs of an active heart attack requiring emergency intervention.',
    },
    {
      icon: '🧘',
      title: 'Stay Calm and Avoid Panic',
      tip: 'Panic and extreme anxiety increase heart rate and worsen cardiac symptoms. Practice slow, deep breathing — inhale for 4 seconds, hold for 4, exhale for 6. Staying calm during a cardiac episode can significantly reduce its severity.',
    },
  ],
};

const getRiskCategory = (riskLevel) => {
  if (!riskLevel) return 'low';
  const l = riskLevel.toLowerCase();
  if (l.includes('critical')) return 'critical';
  if (l.includes('high')) return 'high';
  if (l.includes('moderate')) return 'moderate';
  return 'low';
};

const getRiskColors = (category) => {
  switch (category) {
    case 'critical': return { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100 text-red-700', icon: 'bg-red-100' };
    case 'high': return { bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-100 text-orange-700', icon: 'bg-orange-100' };
    case 'moderate': return { bg: 'bg-yellow-50', border: 'border-yellow-200', badge: 'bg-yellow-100 text-yellow-700', icon: 'bg-yellow-100' };
    default: return { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-100 text-green-700', icon: 'bg-green-100' };
  }
};

const HealthTips = ({ riskLevel }) => {
  const [currentTip, setCurrentTip] = useState(null);
  const [tipIndex, setTipIndex] = useState(0);

  const category = getRiskCategory(riskLevel);
  const colors = getRiskColors(category);
  const tips = tipsByRisk[category];

  useEffect(() => {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const index = dayOfYear % tips.length;
    setTipIndex(index);
    setCurrentTip(tips[index]);
  }, [riskLevel]);

  const nextTip = () => {
    const next = (tipIndex + 1) % tips.length;
    setTipIndex(next);
    setCurrentTip(tips[next]);
  };

  const prevTip = () => {
    const prev = (tipIndex - 1 + tips.length) % tips.length;
    setTipIndex(prev);
    setCurrentTip(tips[prev]);
  };

  if (!currentTip) return null;

  return (
    <div className={`rounded-2xl border p-6 h-full flex flex-col ${colors.bg} ${colors.border}`}>

      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💡</span>
          <h3 className="font-bold text-slate-900 text-lg">Daily Health Tip</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.badge}`}>
          {category.charAt(0).toUpperCase() + category.slice(1)} Risk
        </span>
      </div>

      {/* Tip Card */}
      <div className="bg-white rounded-xl p-5 shadow-sm mb-5 flex-1">
        <div className="flex flex-col gap-4">
          <div className={`text-4xl w-16 h-16 rounded-xl flex items-center justify-center ${colors.icon}`}>
            {currentTip.icon}
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-lg mb-2">{currentTip.title}</h4>
            <p className="text-slate-600 text-sm leading-relaxed">{currentTip.tip}</p>
          </div>
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {tips.map((t, i) => (
          <button
            key={i}
            onClick={() => { setTipIndex(i); setCurrentTip(tips[i]); }}
            className={`h-1.5 rounded-full transition-all ${i === tipIndex ? 'bg-slate-700' : 'bg-slate-200'}`}
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevTip}
          className="text-slate-500 hover:text-slate-900 text-sm font-medium px-3 py-2 rounded-lg hover:bg-white transition"
        >
          ← Prev
        </button>
        <span className="text-sm text-slate-400 font-medium">{tipIndex + 1} / {tips.length}</span>
        <button
          onClick={nextTip}
          className="text-slate-500 hover:text-slate-900 text-sm font-medium px-3 py-2 rounded-lg hover:bg-white transition"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default HealthTips;