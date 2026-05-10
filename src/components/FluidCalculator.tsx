import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Droplet, Scale, Info, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function FluidCalculator() {
  const [weight, setWeight] = useState<number>(10);
  const [dehydration, setDehydration] = useState<'none' | 'mild' | 'moderate' | 'severe'>('none');

  const maintenance = useMemo(() => {
    // Holiday-Segar Formula
    if (weight <= 10) return weight * 100;
    if (weight <= 20) return 1000 + (weight - 10) * 50;
    return 1500 + (weight - 20) * 20;
  }, [weight]);

  const deficit = useMemo(() => {
    const percentages = { none: 0, mild: 50, moderate: 100, severe: 150 };
    return weight * percentages[dehydration];
  }, [weight, dehydration]);

  const total24h = maintenance + deficit;

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 md:p-8">
      <header className="flex flex-col gap-2 mb-8">
        <div className="flex items-center gap-3">
          <Droplet className="w-8 h-8 text-cyan-600" />
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-sans">液体疗法计算</h2>
        </div>
        <p className="text-gray-500 font-sans">基于 Holiday-Segar 公式及脱水程度评估</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-5 space-y-6 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-sans flex items-center gap-1">
                <Scale className="w-3 h-3" /> 当前体重 (kg)
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-cyan-500 outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3 font-sans">脱水程度</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'none', label: '无脱水', color: 'bg-green-50 text-green-700 border-green-200' },
                  { id: 'mild', label: '轻度', color: 'bg-blue-50 text-blue-700 border-blue-200' },
                  { id: 'moderate', label: '中度', color: 'bg-orange-50 text-orange-700 border-orange-200' },
                  { id: 'severe', label: '重度', color: 'bg-red-50 text-red-700 border-red-200' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setDehydration(item.id as any)}
                    className={cn(
                      "py-3 px-4 rounded-xl border text-sm font-bold transition-all",
                      dehydration === item.id ? item.color : "bg-white border-gray-100 text-gray-400"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">生理需要量</p>
                <p className="text-3xl font-black text-gray-900 font-mono">{maintenance} <span className="text-sm font-bold text-gray-400">ml/d</span></p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">累计损失量</p>
                <p className="text-3xl font-black text-gray-900 font-mono">{deficit} <span className="text-sm font-bold text-gray-400">ml/d</span></p>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-50">
              <p className="text-[10px] font-bold text-cyan-600 uppercase tracking-widest mb-1">24小时总补液建议量</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black text-gray-900 tracking-tighter font-mono">{total24h}</span>
                <span className="text-lg font-bold text-gray-400 font-sans">ml</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-cyan-50 rounded-2xl border border-cyan-100">
                <p className="text-[10px] font-bold text-cyan-700 uppercase mb-1">前8小时输入量</p>
                <p className="text-xl font-bold text-cyan-900 font-mono">{Math.round(deficit / 2 + maintenance / 3)} ml</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">余下16小时输入量</p>
                <p className="text-xl font-bold text-gray-600 font-mono">{Math.round(total24h - (deficit / 2 + maintenance / 3))} ml</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 flex gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <div className="text-sm text-amber-800 space-y-1 font-sans leading-relaxed">
              <p className="font-bold">临床提醒：</p>
              <p>1. 补液张力需根据腹泻性质（等渗/低渗/高渗）决定，通常先给 1/2 - 2/3 张。</p>
              <p>2. 重度脱水首选 20ml/kg 等渗液扩容。</p>
              <p>3. 见尿补钾，注意监测电解质状态。</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
