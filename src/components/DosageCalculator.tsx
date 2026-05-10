import React, { useState } from 'react';
import { Calculator, Search, Scale, Info, ChevronRight, Check } from 'lucide-react';
import { cn } from '../lib/utils';

interface Drug {
  name: string;
  category: string;
  dosagePerHour: string;
  maxDaily: string;
  concentration?: string; // e.g. "20mg/ml"
  notes: string;
}

const COMMON_DRUGS: Drug[] = [
  { name: '布洛芬 (Ibuprofen)', category: '退热止痛', dosagePerHour: '10mg/kg/次', maxDaily: '40mg/kg/天', notes: '每6-8小时一次，饭后服用以减少胃部不适。' },
  { name: '对乙酰氨基酚 (Tylenol)', category: '退热止痛', dosagePerHour: '15mg/kg/次', maxDaily: '75mg/kg/天', notes: '每4-6小时一次，24小时内不超过5次。' },
  { name: '阿莫西林 (Amoxicillin)', category: '抗生素', dosagePerHour: '45-90mg/kg/天', maxDaily: '分2-3次', notes: '常用剂量通常为 45mg/kg/天。' },
  { name: '西替利嗪 (Cetirizine)', category: '抗过敏', dosagePerHour: '0.25mg/kg/天', maxDaily: '1次/天', notes: '6个月以上患儿使用。' },
];

export default function DosageCalculator() {
  const [weight, setWeight] = useState<number>(10);
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 md:p-8">
      <header className="flex flex-col gap-2 mb-8">
        <div className="flex items-center gap-3">
          <Calculator className="w-8 h-8 text-emerald-600" />
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-sans">药物剂量计算</h2>
        </div>
        <p className="text-gray-500 font-sans">基于体重的儿科常用药物自动化剂量评估</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-sans flex items-center gap-1">
                <Scale className="w-3 h-3 text-emerald-500" /> 患儿体重 (kg)
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full px-4 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none font-mono text-xl font-bold"
              />
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">常用药物列表</p>
              <div className="space-y-2">
                {COMMON_DRUGS.map((drug) => (
                  <button
                    key={drug.name}
                    onClick={() => setSelectedDrug(drug)}
                    className={cn(
                      "w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between group",
                      selectedDrug?.name === drug.name 
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-100" 
                        : "bg-white text-gray-700 border-gray-50 hover:border-emerald-100"
                    )}
                  >
                    <div>
                      <p className="font-bold text-sm">{drug.name}</p>
                      <p className={cn("text-[10px] font-medium mt-0.5", selectedDrug?.name === drug.name ? "text-emerald-100" : "text-gray-400")}>{drug.category}</p>
                    </div>
                    {selectedDrug?.name === drug.name ? <Check className="w-4 h-4" /> : <ChevronRight className="w-4 h-4 text-gray-300 group-hover:translate-x-1 transition-transform" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7">
          {selectedDrug ? (
            <div className="space-y-6">
              <div className="bg-emerald-900 text-white p-8 rounded-[40px] shadow-2xl shadow-emerald-100 relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-800 rounded-full blur-3xl opacity-50" />
                
                <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-[3px] mb-4">计算结果 • {selectedDrug.name}</p>
                
                <div className="space-y-6 relative z-10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-black font-mono tracking-tighter">
                      {selectedDrug.name.includes('对乙酰氨基酚') ? (weight * 15).toFixed(0) : 
                       selectedDrug.name.includes('布洛芬') ? (weight * 10).toFixed(0) :
                       selectedDrug.name.includes('阿莫西林') ? (weight * 15).toFixed(0) : '---'}
                    </span>
                    <span className="text-xl font-bold text-emerald-400">mg / 次</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-800/40 rounded-2xl border border-emerald-700/50">
                      <p className="text-[10px] font-bold text-emerald-300 uppercase mb-1">用法用量</p>
                      <p className="text-sm font-medium">{selectedDrug.dosagePerHour}</p>
                    </div>
                    <div className="p-4 bg-emerald-800/40 rounded-2xl border border-emerald-700/50">
                      <p className="text-[10px] font-bold text-emerald-300 uppercase mb-1">24h 极值</p>
                      <p className="text-sm font-medium">{selectedDrug.maxDaily}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-4">
                <div className="flex items-center gap-2 text-gray-900 font-bold font-sans">
                  <Info className="w-5 h-5 text-emerald-500" />
                  <h3>临床注意事项</h3>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed font-sans">{selectedDrug.notes}</p>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3 text-[11px] text-amber-800 italic">
                  <span>⚠️ 警告：本计算器结果仅供临床参考。用药前请务必核对药品说明书及医院内临床规范。</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-gray-50 rounded-[40px] border border-dashed border-gray-200">
              <Search className="w-12 h-12 text-gray-200 mb-4" />
              <h3 className="text-lg font-bold text-gray-900">请选择药物</h3>
              <p className="text-sm text-gray-400 max-w-xs mt-2">在左侧列表中点击具体药品，系统将根据当前录入的体重自动换算单次及单日建议剂量。</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
