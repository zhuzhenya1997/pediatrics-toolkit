import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Baby, 
  Droplet, 
  Zap, 
  Calculator, 
  ChevronRight,
  Menu,
  X,
  HeartPulse,
  Activity
} from 'lucide-react';
import GrowthAssessment from './components/GrowthAssessment';
import FluidCalculator from './components/FluidCalculator';
import EmergencyScore from './components/EmergencyScore';
import DosageCalculator from './components/DosageCalculator';
import JaundiceAssessment from './components/JaundiceAssessment';
import { cn } from './lib/utils';

type Tool = 'growth' | 'fluid' | 'emergency' | 'dosage' | 'jaundice';

export default function App() {
  const [activeTool, setActiveTool] = useState<Tool>('growth');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const tools = [
    { id: 'growth' as const, name: '生长发育评估', icon: Baby, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'fluid' as const, name: '补液计算', icon: Droplet, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { id: 'emergency' as const, name: '急危重症评分', icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 'dosage' as const, name: '药物剂量计算', icon: Calculator, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 'jaundice' as const, name: '新生儿黄疸', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex text-gray-900 font-sans selection:bg-blue-100 flex-col lg:flex-row">
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-xl shadow-md lg:hidden border border-gray-100"
      >
        {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-gray-100 transform transition-transform duration-300 lg:translate-x-0 lg:static flex flex-col h-full",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8 flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tight text-gray-900 leading-none">儿科工具箱</h1>
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">Clinical Toolkit</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <p className="px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">核心模块</p>
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => {
                setActiveTool(tool.id);
                setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-2xl transition-all group",
                activeTool === tool.id 
                  ? "bg-gray-900 text-white shadow-xl shadow-gray-200" 
                  : "hover:bg-gray-50 text-gray-500"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-xl transition-colors",
                  activeTool === tool.id ? "bg-gray-800" : tool.bg
                )}>
                  <tool.icon className={cn("w-5 h-5", activeTool === tool.id ? "text-white" : tool.color)} />
                </div>
                <span className="font-bold text-sm tracking-tight">{tool.name}</span>
              </div>
              <ChevronRight className={cn(
                "w-4 h-4 opacity-0 transition-all",
                activeTool === tool.id ? "opacity-100" : "group-hover:opacity-40"
              )} />
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-gray-50 mt-auto">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[2px]">系统就绪</span>
          </div>
          <p className="text-[10px] text-gray-300 font-medium">版本 1.0.4 • WHO 标准集成</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-auto pt-16 lg:pt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full min-h-full"
          >
            {activeTool === 'growth' && <GrowthAssessment />}
            {activeTool === 'fluid' && <FluidCalculator />}
            {activeTool === 'emergency' && <EmergencyScore />}
            {activeTool === 'dosage' && <DosageCalculator />}
            {activeTool === 'jaundice' && <JaundiceAssessment />}
            {/* Fallback for unhandled tools (though all should be handled now) */}
            {!['growth', 'fluid', 'emergency', 'dosage', 'jaundice'].includes(activeTool) && (
              <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-8">
                <div className="w-24 h-24 bg-gray-50 rounded-3xl flex items-center justify-center mb-6 border border-gray-100">
                  <Calculator className="w-10 h-10 text-gray-200" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">模块正在建设中</h3>
                <p className="text-gray-400 max-w-sm font-sans">【{tools.find(t => t.id === activeTool)?.name}】属于高级临床计算模块，功能正在内部审核并适配医学规范，近期将开启测试。</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Global Floating Pulse */}
        <div className="fixed bottom-8 right-8 pointer-events-none hidden md:block">
          <div className="relative">
            <HeartPulse className="w-8 h-8 text-blue-100" />
            <div className="absolute inset-0 bg-blue-100 rounded-full blur-xl opacity-20 animate-pulse" />
          </div>
        </div>
      </main>
    </div>
  );
}
