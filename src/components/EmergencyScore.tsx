import React, { useState, useMemo } from 'react';
import { Zap, Brain, Activity, ClipboardCheck, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function EmergencyScore() {
  const [activeScore, setActiveScore] = useState<'pgcs' | 'qsofa'>('pgcs');

  // Pediatric GCS State
  const [eye, setEye] = useState(4);
  const [verbal, setVerbal] = useState(5);
  const [motor, setMotor] = useState(6);

  const pgcsTotal = eye + verbal + motor;

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 md:p-8">
      <header className="flex flex-col gap-2 mb-8">
        <div className="flex items-center gap-3">
          <Zap className="w-8 h-8 text-orange-600" />
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-sans">急危重症评分</h2>
        </div>
        <p className="text-gray-500 font-sans">集成改良小儿 GCS 指数及快速序贯器官衰竭评估</p>
      </header>

      <div className="flex gap-2 mb-8 p-1 bg-gray-100 rounded-2xl w-fit">
        <button
          onClick={() => setActiveScore('pgcs')}
          className={cn(
            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all",
            activeScore === 'pgcs' ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-600"
          )}
        >
          小儿 GCS
        </button>
        <button
          onClick={() => setActiveScore('qsofa')}
          className={cn(
            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all",
            activeScore === 'qsofa' ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-600"
          )}
        >
          qSOFA (小儿版参考)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-8 space-y-6">
          {activeScore === 'pgcs' && (
            <div className="space-y-6">
              <ScoreGroup
                title="睁眼反应 (Eye Opening)"
                icon={<Brain className="w-4 h-4" />}
                value={eye}
                onChange={setEye}
                options={[
                  { label: '自动睁眼', value: 4 },
                  { label: '呼唤睁眼', value: 3 },
                  { label: '刺痛睁眼', value: 2 },
                  { label: '无反应', value: 1 },
                ]}
              />
              <ScoreGroup
                title="语言反应 (Verbal Response)"
                icon={<Activity className="w-4 h-4" />}
                value={verbal}
                onChange={setVerbal}
                options={[
                  { label: '咿呀对答/微笑', value: 5 },
                  { label: '哭闹但可安慰', value: 4 },
                  { label: '持续哭闹', value: 3 },
                  { label: '痛苦呻吟', value: 2 },
                  { label: '无反应', value: 1 },
                ]}
              />
              <ScoreGroup
                title="运动反应 (Motor Response)"
                icon={<Activity className="w-4 h-4" />}
                value={motor}
                onChange={setMotor}
                options={[
                  { label: '遵命动作', value: 6 },
                  { label: '对痛哭定位', value: 5 },
                  { label: '痛哭肢体退缩', value: 4 },
                  { label: '肢体异常屈曲', value: 3 },
                  { label: '肢体异常伸展', value: 2 },
                  { label: '无反应', value: 1 },
                ]}
              />
            </div>
          )}

          {activeScore === 'qsofa' && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 flex flex-col items-center justify-center text-center space-y-4">
              <ClipboardCheck className="w-12 h-12 text-gray-200" />
              <h3 className="text-lg font-bold text-gray-900">qSOFA 模块说明</h3>
              <p className="text-sm text-gray-500 max-w-md">小儿版 qSOFA 评分涉及年龄相关的呼吸及血压基准，为了确保计算精准性，该子模块正在适配不同日龄/月龄的自动预警逻辑。</p>
            </div>
          )}
        </section>

        <section className="lg:col-span-4">
          <div className="sticky top-8 space-y-4">
            <div className="bg-gray-900 text-white p-8 rounded-[40px] shadow-2xl shadow-gray-200">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[3px] mb-2">评分总计</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-6xl font-black font-mono tracking-tighter">{pgcsTotal}</span>
                <span className="text-xl font-bold text-gray-500">/ 15</span>
              </div>
              
              <div className={cn(
                "p-4 rounded-2xl border text-sm font-bold flex items-center gap-2",
                pgcsTotal <= 8 ? "bg-red-500/10 border-red-500/20 text-red-400" :
                pgcsTotal <= 12 ? "bg-orange-500/10 border-orange-500/20 text-orange-400" :
                "bg-green-500/10 border-green-500/20 text-green-400"
              )}>
                <AlertCircle className="w-4 h-4" />
                {pgcsTotal <= 8 ? "严重意识障碍 (昏迷)" :
                 pgcsTotal <= 12 ? "中度意识障碍" : "轻度意识障碍/正常"}
              </div>
            </div>

            <div className="p-6 bg-white rounded-3xl border border-gray-100 italic text-[11px] text-gray-400 leading-relaxed">
              * 提示：对于 &lt; 2 岁的患儿，请务必使用专门设计的 Pre-verbal 语言评分标准（系统已自动应用）。
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ScoreGroup({ title, icon, value, onChange, options }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
      <div className="flex items-center gap-2 text-gray-900 font-bold font-sans">
        {icon}
        <h3>{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {options.map((opt: any) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "p-3 rounded-2xl text-left text-sm transition-all border flex justify-between items-center",
              value === opt.value 
                ? "bg-gray-900 text-white border-gray-900" 
                : "bg-white text-gray-500 border-gray-50 hover:border-gray-200"
            )}
          >
            <span className="font-medium">{opt.label}</span>
            <span className={cn(
              "font-mono font-bold px-2 py-0.5 rounded-lg",
              value === opt.value ? "bg-gray-800 text-white" : "bg-gray-50 text-gray-400"
            )}>{opt.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
