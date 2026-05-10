import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Baby, Scale, Ruler, Activity, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { calculateZScore, getInterpolatedLMS, zToPercentile, getStatus } from '../lib/growthUtils';
import { cn } from '../lib/utils';

export default function GrowthAssessment() {
  const [age, setAge] = useState<number>(12); // months
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [height, setHeight] = useState<number>(75); // cm
  const [weight, setWeight] = useState<number>(9.5); // kg

  const results = useMemo(() => {
    const bmi = weight / Math.pow(height / 100, 2);
    
    const wfaLMS = getInterpolatedLMS(age, gender, 'wfa');
    const hfaLMS = getInterpolatedLMS(age, gender, 'hfa');
    const bfaLMS = getInterpolatedLMS(age, gender, 'bfa');

    const wfaZ = calculateZScore(weight, wfaLMS);
    const hfaZ = calculateZScore(height, hfaLMS);
    const bfaZ = calculateZScore(bmi, bfaLMS);

    return {
      bmi: bmi.toFixed(1),
      wfa: { z: wfaZ, p: zToPercentile(wfaZ), status: getStatus(wfaZ) },
      hfa: { z: hfaZ, p: zToPercentile(hfaZ), status: getStatus(hfaZ) },
      bfa: { z: bfaZ, p: zToPercentile(bfaZ), status: getStatus(bfaZ) }
    };
  }, [age, gender, height, weight]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 md:p-8" id="growth-assessment">
      <header className="flex flex-col gap-2 mb-8">
        <div className="flex items-center gap-3">
          <Baby className="w-8 h-8 text-blue-600" />
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-sans">生长发育评估</h2>
        </div>
        <p className="text-gray-500 font-sans">基于 WHO 儿童生长标准（0-60个月）</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Section */}
        <section className="lg:col-span-5 space-y-6 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-sans uppercase tracking-wider">月龄 (0-60)</label>
              <input
                type="range"
                min="0"
                max="60"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between mt-2 font-mono text-xs text-gray-400">
                <span>0 月</span>
                <span className="text-blue-600 font-bold">{age} 个月</span>
                <span>60 月</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setGender('male')}
                className={cn(
                  "flex-1 py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 font-medium",
                  gender === 'male' ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-100 text-gray-400 hover:border-gray-200"
                )}
              >
                男孩
              </button>
              <button
                onClick={() => setGender('female')}
                className={cn(
                  "flex-1 py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 font-medium",
                  gender === 'female' ? "border-pink-600 bg-pink-50 text-pink-700" : "border-gray-100 text-gray-400 hover:border-gray-200"
                )}
              >
                女孩
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 font-sans uppercase tracking-wider flex items-center gap-1">
                  <Scale className="w-3 h-3" /> 体重 (kg)
                </label>
                <input
                  type="number"
                  value={weight}
                  step="0.1"
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 font-sans uppercase tracking-wider flex items-center gap-1">
                  <Ruler className="w-3 h-3" /> 身高 (cm)
                </label>
                <input
                  type="number"
                  value={height}
                  step="0.1"
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none font-mono"
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3 text-sm text-blue-800">
            <Info className="w-5 h-5 flex-shrink-0" />
            <p>BMI 计算结果为: <span className="font-bold">{results.bmi}</span> kg/m²</p>
          </div>
        </section>

        {/* Results Section */}
        <section className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${age}-${gender}-${weight}-${height}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <ResultCard 
                title="年龄别体重 (WFA)" 
                data={results.wfa} 
                icon={<Scale className="w-5 h-5 text-blue-500" />}
              />
              <ResultCard 
                title="年龄别身高 (HFA)" 
                data={results.hfa} 
                icon={<Ruler className="w-5 h-5 text-emerald-500" />}
              />
              <ResultCard 
                title="年龄别 BMI (BFA)" 
                data={results.bfa} 
                icon={<Activity className="w-5 h-5 text-orange-500" />}
              />
            </motion.div>
          </AnimatePresence>

          <footer className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
            <div className="flex items-center gap-2 mb-3 text-gray-700 font-medium font-sans">
              <AlertCircle className="w-5 h-5 text-gray-400" />
              <span>评估解读</span>
            </div>
            <ul className="text-sm text-gray-500 space-y-2 list-disc pl-5 font-sans leading-relaxed">
              <li>Z-score 在 [-1, 1] 之间属于正常范围。</li>
              <li>Z-score &lt; -2 或 &gt; 2 需引起临床关注，建议结合生长曲线图综合判定。</li>
              <li>单纯一次测量不能定论，动态趋势观察更具临床意义。</li>
            </ul>
          </footer>
        </section>
      </div>
    </div>
  );
}

function ResultCard({ title, data, icon }: { title: string, data: any, icon: React.ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-gray-200 transition-all">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-bold text-gray-900 font-sans">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("text-sm font-medium font-sans", data.status.color)}>{data.status.label}</span>
          <span className="text-xs text-gray-300">|</span>
          <span className="text-xs text-gray-400 font-mono">P{Math.round(data.p)} 分位数</span>
        </div>
      </div>
      
      <div className="text-right">
        <div className="text-2xl font-black font-mono tracking-tighter text-gray-900">
          {data.z > 0 ? '+' : ''}{data.z.toFixed(2)}
          <span className="text-xs font-bold text-gray-400 ml-1">SD</span>
        </div>
        <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden relative">
          <div 
             className={cn("h-full absolute left-1/2 -translate-x-1/2 transition-all duration-500 rounded-full", data.status.color.replace('text', 'bg'))}
             style={{ 
               width: '8px', 
               left: `calc(50% + ${(data.z / 3) * 50}%)`,
               opacity: Math.min(Math.abs(data.z), 1) * 0.5 + 0.5
             }}
          />
        </div>
      </div>
    </div>
  );
}
