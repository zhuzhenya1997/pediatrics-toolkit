import React, { useState, useMemo } from 'react';
import { Activity, Clock, AlertTriangle, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function JaundiceAssessment() {
  const [hours, setHours] = useState<number>(48);
  const [bilirubin, setBilirubin] = useState<number>(180); // umol/L
  const [risk, setRisk] = useState<'low' | 'medium' | 'high'>('medium');

  // Simplified Bhutani Curve / AAP 2022 Data (umol/L)
  // These are simplified thresholds for demonstration
  const status = useMemo(() => {
    // Basic logic mapping hours to phototherapy thresholds (simplified)
    const threshold = hours < 24 ? 120 : hours < 48 ? 170 : hours < 72 ? 210 : 250;
    const diff = bilirubin - threshold;

    if (diff > 50) return { label: '需换血或强烈加强光疗', color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100', level: 'danger' };
    if (diff > 0) return { label: '达到光疗指征', color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100', level: 'warning' };
    return { label: '动态观察，暂未达标', color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-100', level: 'safe' };
  }, [hours, bilirubin]);

  // Mock data for chart visualization
  const chartData = useMemo(() => {
    const data = [];
    for (let h = 0; h <= 120; h += 24) {
      data.push({
        hour: h,
        lowRisk: 100 + (h / 120) * 200,
        highRisk: 70 + (h / 120) * 150,
        patient: h === hours ? bilirubin : null
      });
    }
    return data;
  }, [hours, bilirubin]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 md:p-8">
      <header className="flex flex-col gap-2 mb-8">
        <div className="flex items-center gap-3">
          <Activity className="w-8 h-8 text-amber-600" />
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-sans">新生儿黄疸评估</h2>
        </div>
        <p className="text-gray-500 font-sans">参考 AAP 第 35 周以上新生儿胆红素管理指南</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <section className="lg:col-span-5 space-y-6 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-sans flex items-center justify-between">
                <span>出生后时间 (小时)</span>
                <span className="font-mono font-bold text-amber-600">{hours} h</span>
              </label>
              <input
                type="range"
                min="0"
                max="168"
                step="4"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">总胆红素 (TSB)</label>
              <div className="relative">
                 <input
                  type="number"
                  value={bilirubin}
                  onChange={(e) => setBilirubin(Number(e.target.value))}
                  className="w-full px-4 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-amber-500 outline-none font-mono text-2xl font-bold"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">μmol/L</span>
              </div>
            </div>

            <div className="space-y-3">
               <label className="block text-sm font-medium text-gray-700 font-sans">风险分层</label>
               <div className="flex gap-2">
                 {[
                   { id: 'low', label: '低危' },
                   { id: 'medium', label: '中危' },
                   { id: 'high', label: '高危' }
                 ].map(r => (
                   <button
                    key={r.id}
                    onClick={() => setRisk(r.id as any)}
                    className={cn(
                      "flex-1 py-2 rounded-xl text-xs font-bold border transition-all",
                      risk === r.id ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-400 border-gray-100"
                    )}
                   >
                     {r.label}
                   </button>
                 ))}
               </div>
               <div className="p-3 bg-gray-50 rounded-xl flex items-start gap-2 text-[10px] text-gray-400 font-sans">
                 <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
                 <p>风险分层依据胎龄及是否存在高危因素（如同族免疫性溶血、G6PD缺乏等）。</p>
               </div>
            </div>
           </div>
        </section>

        {/* Results & Visual */}
        <section className="lg:col-span-7 space-y-4">
          <div className={cn("p-8 rounded-[40px] border transition-all shadow-sm", status.bg, status.border)}>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[3px] mb-2 font-sans">评估结果</p>
            <h3 className={cn("text-2xl font-black font-sans leading-tight", status.color)}>{status.label}</h3>
            
            <div className="mt-6 flex items-center gap-4">
              <div className="text-center bg-white/50 px-4 py-2 rounded-2xl">
                <p className="text-[10px] font-bold text-gray-400 mb-1">当前值</p>
                <p className="font-mono font-bold text-gray-900">{bilirubin}</p>
              </div>
              <div className="text-center bg-white/50 px-4 py-2 rounded-2xl">
                <p className="text-[10px] font-bold text-gray-400 mb-1">光疗阈值 (估)</p>
                <p className="font-mono font-bold text-gray-900">{hours < 24 ? 120 : 210}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-[40px] border border-gray-100 shadow-sm">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[3px] mb-4">趋势预览 (示意图)</p>
            <div className="h-[200px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={chartData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                   <XAxis dataKey="hour" hide />
                   <YAxis hide domain={[0, 400]} />
                   <Tooltip />
                   <Line type="monotone" dataKey="lowRisk" stroke="#FBBF24" strokeWidth={2} dot={false} />
                   <Line type="monotone" dataKey="highRisk" stroke="#F59E0B" strokeWidth={2} dot={false} />
                   <ReferenceLine x={hours} stroke="#6B7280" strokeDasharray="3 3" />
                 </LineChart>
               </ResponsiveContainer>
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-300 uppercase tracking-widest px-2">
              <span>0h</span>
              <span>168h (7天)</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
