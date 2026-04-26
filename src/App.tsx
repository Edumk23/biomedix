/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Heart, 
  Activity, 
  Cpu, 
  BookOpen, 
  LayoutDashboard, 
  User,
  Trophy,
  Award,
  Medal,
  ChevronRight,
  Play,
  Zap,
  CheckCircle2,
  AlertCircle,
  FlaskConical,
  GraduationCap,
  Sparkles,
  X,
  Check,
  Rocket,
  Wrench,
  Dna,
  Binary,
  Microscope,
  Stethoscope,
  Flame,
  ArrowLeft,
  Target,
  Settings,
  ShieldCheck,
  Waves,
  Bell,
  Star,
  Circle,
  Triangle,
  Wind,
  Droplet,
  Database,
  Power,
  Trash2,
  Settings2,
  AlertTriangle,
  RotateCcw,
  Thermometer,
  Crown,
  ShoppingBag,
  Target as TargetIcon,
  Coins
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine 
} from 'recharts';
import { ProgressProvider, useProgress } from './context/ProgressContext.tsx';
import { SUBJECTS, FAULT_CASES, EQUIPMENT_DATABASE } from './data/mockData.ts';
import { AVATARS, BANNERS, TITLES } from './constants.tsx';
import { AIAdvisor } from './components/AIAdvisor.tsx';
import { ShopView, LeaderboardView, DailyMissionsView } from './components/Gamification.tsx';
import { soundService } from './services/soundService';

// --- Shared Elements ---

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'home', icon: LayoutDashboard, label: 'Inicio' },
    { id: 'learn', icon: GraduationCap, label: 'Aprender' },
    { id: 'shop', icon: ShoppingBag, label: 'Tienda' },
    { id: 'rank', icon: TargetIcon, label: 'Ranking' },
    { id: 'sim', icon: Activity, label: 'Señales' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 pb-safe z-50 rounded-t-[2rem] shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center px-4 py-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                soundService.play('click');
              }}
              className={`flex flex-col items-center gap-1 transition-all relative py-1 ${
                isActive ? 'text-indigo-600' : 'text-slate-500'
              }`}
            >
              <div className={`p-2.5 rounded-2xl transition-all ${isActive ? 'bg-indigo-500/10 text-indigo-600' : ''}`}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[7px] font-black uppercase tracking-[0.1em]">{tab.label}</span>
              {isActive && <motion.div layoutId="nav-glow" className="absolute -bottom-1 w-6 h-0.5 bg-indigo-500 shadow-[0_0_10px_#6366f1] rounded-full" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

const Header = ({ onProfileClick, onMissionsClick }: { onProfileClick: () => void, onMissionsClick: () => void }) => {
  const { progress } = useProgress();
  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-xl z-40 px-5 py-4 flex justify-between items-center border-b border-slate-100 shadow-sm">
      <div className="flex items-center gap-3">
         <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20 group-hover:rotate-12 transition-transform">
                <Dna size={20} />
            </div>
            <h1 className="text-lg font-black text-slate-900 italic tracking-tighter">Bio<span className="text-indigo-500">Medix</span></h1>
         </div>
      </div>
      
      <div className="flex items-center gap-2.5">
         <button 
            onClick={() => {
                onMissionsClick();
                soundService.play('click');
            }}
            className="w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-emerald-500 hover:bg-slate-50 transition-colors relative shadow-sm"
         >
            <Target size={20} />
            {progress.dailyMissions.some(m => m.completed && !m.claimed) && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white animate-bounce" />
            )}
         </button>

         <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 flex items-center gap-3 scale-90 origin-right">
            <div className="flex items-center gap-1 border-r border-slate-200 pr-2.5">
                <Coins size={12} className="text-indigo-500" />
                <span className="text-[10px] font-black text-slate-700 tabular-nums">{progress.bioCoins}</span>
            </div>
            <div className="flex items-center gap-1">
                <Heart size={12} className="text-rose-500" fill="currentColor" />
                <span className="text-[10px] font-black text-slate-700 tabular-nums">{progress.lives}</span>
            </div>
         </div>
         
         <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
                onProfileClick();
                soundService.play('click');
            }}
            className="w-10 h-10 bg-white rounded-xl border-2 border-indigo-100 p-0.5 cursor-pointer overflow-hidden shadow-sm relative group"
         >
            <div className="w-full h-full bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 overflow-hidden">
                {(() => {
                    const avatar = AVATARS.find(a => a.id === progress.currentAvatar) || AVATARS[0];
                    const Icon = avatar.icon;
                    return (
                        <div className={`w-full h-full ${avatar.color} flex items-center justify-center`}>
                            <Icon size={24} className="text-white" />
                        </div>
                    );
                })()}
            </div>
         </motion.div>
      </div>
    </header>
  );
};

// --- Component: Trophy Case ---

const TrophyCaseView = ({ onClose }: { onClose: () => void }) => {
    const { progress } = useProgress();

    const medalData = [
        { id: 'medal_electronica', title: 'Ingeniero', subject: 'Electrónica', icon: Cpu, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
        { id: 'medal_morfofisiologia', title: 'Fisiólogo', subject: 'Anatomía', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200' },
        { id: 'medal_imageneologia', title: 'Experto', subject: 'Imagen', icon: Activity, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-200' },
        { id: 'medal_seguridad', title: 'Guardián', subject: 'Seguridad', icon: ShieldCheck, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' },
        { id: 'medal_soportevida', title: 'Héroe SV', subject: 'Soporte Vital', icon: Award, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    ];

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[300] flex items-center justify-center p-4"
        >
            <div className="bg-white rounded-[2.5rem] w-full max-w-sm overflow-hidden shadow-2xl relative flex flex-col max-h-[85vh]">
                <div className="p-6 bg-slate-900 text-white relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -translate-y-12 translate-x-12" />
                    <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors bg-white/5 p-2 rounded-xl">
                        <X size={20} />
                    </button>
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-indigo-400 block mb-1">Vitrina de Logros</span>
                    <h2 className="text-2xl font-black italic uppercase tracking-tighter leading-none">Sala de <span className="text-indigo-400">Trofeos</span></h2>
                </div>

                <div className="p-5 overflow-y-auto no-scrollbar flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        {medalData.map((medal, i) => {
                            const isUnlocked = progress.achievements.includes(medal.id);
                            const Icon = medal.icon;
                            return (
                                <motion.div 
                                    key={medal.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                    className={`relative p-3 rounded-[2rem] border-2 flex flex-col items-center text-center transition-all ${
                                        isUnlocked 
                                            ? `${medal.bg} ${medal.border} shadow-lg shadow-indigo-500/5` 
                                            : 'bg-slate-50 border-slate-100 opacity-40'
                                    }`}
                                >
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-2 ${
                                        isUnlocked ? 'bg-white shadow-md' : 'bg-slate-200'
                                    }`}>
                                        <Icon size={24} className={isUnlocked ? medal.color : 'text-slate-400'} />
                                    </div>
                                    <h4 className={`text-[9px] font-black uppercase leading-tight ${isUnlocked ? 'text-slate-800' : 'text-slate-400'}`}>
                                        {medal.title}
                                    </h4>
                                    <p className="text-[7px] font-bold text-slate-400 uppercase mt-1 tracking-widest">{medal.subject}</p>
                                    
                                    {isUnlocked && (
                                        <motion.div 
                                            animate={{ scale: [1, 1.2, 1] }} 
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className="absolute -top-1 -right-1 bg-amber-400 text-white p-1 rounded-lg shadow-lg"
                                        >
                                            <Star size={8} fill="currentColor" />
                                        </motion.div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                <div className="p-5 bg-slate-50 border-t border-slate-100">
                    <div className="flex justify-between items-center bg-white p-3 rounded-2xl shadow-sm border border-slate-200">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                                <Medal size={18} />
                            </div>
                            <div>
                                <div className="text-[8px] font-black text-slate-800 uppercase leading-none">Colección</div>
                                <div className="text-[12px] font-black text-indigo-600 uppercase italic mt-0.5">
                                    {progress.completedSubjects.length} / 5 Medallas
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

// --- View: User Profile ---

const ProfileView = ({ onClose }: { onClose: () => void }) => {
    const { progress, resetProgress } = useProgress();
    const [showTrophies, setShowTrophies] = useState(false);
    
    const stats = [
        { label: 'Racha', value: `${progress.streak || 0} Días`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
        { label: 'Total XP', value: progress.xp, icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50' },
        { label: 'Liga', value: 'Platino', icon: Target, color: 'text-duo-purple', bg: 'bg-duo-lavender' },
        { label: 'Rango', value: 'Ingeniero Sr.', icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    ];

    const [isConfirmingReset, setIsConfirmingReset] = useState(false);

    const handleReset = () => {
        if (!isConfirmingReset) {
            setIsConfirmingReset(true);
            return;
        }
        localStorage.clear(); 
        sessionStorage.clear();
        // Force refresh and go to root
        window.location.replace('/'); 
    };

    const achievements = [
        { title: 'Primeros Pasos', desc: 'Completaste tu primera lección', unlocked: true, icon: Star },
        { title: 'Racha de Fuego', desc: 'Mantén una racha de 7 días', unlocked: true, icon: Flame },
        { title: 'Experto en Circuitos', desc: 'Domina 5 lecciones de electrónica', unlocked: progress.completedLessons.length >= 5, icon: Cpu },
        { title: 'Salvavidas', desc: 'Realiza un diagnóstico perfecto', unlocked: false, icon: Heart },
    ];

    return (
        <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-slate-50 z-[250] flex flex-col overflow-y-auto"
        >
            <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <button onClick={onClose} className="p-2 bg-slate-100 rounded-2xl text-slate-600 hover:bg-slate-200 transition-all">
                    <ArrowLeft size={20} />
                </button>
                <div className="text-center">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600">BioCredential</h4>
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Digital ID: #8829-X</span>
                </div>
                <div className="w-10 h-10" />
            </div>

            <div className="p-6 space-y-8 max-w-sm mx-auto w-full pb-20 relative">
                {/* ID Card Style Header */}
                <div className={`p-8 rounded-[3rem] border shadow-2xl relative overflow-hidden group ${
                    (BANNERS.find(b => b.id === progress.currentBanner) || BANNERS[0]).background
                } ${
                    (BANNERS.find(b => b.id === progress.currentBanner) || BANNERS[0]).border
                }`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-12 -translate-y-12 blur-2xl" />
                    
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-24 h-24 bg-slate-800 rounded-[2rem] p-1 shadow-xl ring-4 ring-slate-900 overflow-hidden flex items-center justify-center">
                                {(() => {
                                    const avatar = AVATARS.find(a => a.id === progress.currentAvatar) || AVATARS[0];
                                    const Icon = avatar.icon;
                                    return (
                                        <div className={`w-full h-full ${avatar.color} flex items-center justify-center`}>
                                            <Icon size={48} className="text-white relative z-10" />
                                        </div>
                                    );
                                })()}
                            </div>
                            <div className="text-right">
                                <div className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest inline-block mb-2 shadow-lg shadow-indigo-600/30">
                                    Nivel {progress.level}
                                </div>
                                <div className="text-white/60 flex items-center gap-1 justify-end text-[10px] font-bold uppercase tracking-tight">
                                    <ShieldCheck size={12} /> Cuenta Verificada
                                </div>
                            </div>
                        </div>

                        <h3 className={`text-2xl font-black uppercase tracking-tight italic ${
                            (TITLES.find(t => t.id === progress.currentTitle) || TITLES[0]).style.includes('text-white') 
                                ? 'text-white' 
                                : 'text-white' // Titles often look better in white on dark banners
                        }`}>
                            {(TITLES.find(t => t.id === progress.currentTitle) || TITLES[0]).name}
                        </h3>
                        <p className="text-white/40 font-bold text-[10px] uppercase tracking-[0.2em] mt-1 border-t border-white/10 pt-3 flex justify-between">
                            <span>Sede: BioSim Labs</span>
                            <span>ID: 2024-STU</span>
                        </p>
                    </div>
                </div>

                {/* Performance Stats */}
                <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Análisis de Desempeño</h4>
                    <div className="grid grid-cols-2 gap-4">
                        {stats.map((stat, i) => (
                            <div key={i} className="bg-white p-5 rounded-[2.5rem] border border-slate-100 hover:border-indigo-200 transition-colors shadow-sm group">
                                <div className={`${stat.bg} ${stat.color} w-9 h-9 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-inner`}>
                                    <stat.icon size={18} />
                                </div>
                                <div className="text-2xl font-black text-slate-800 tabular-nums leading-none mb-1">{stat.value}</div>
                                <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trophy Case Entry */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center px-2">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Logros Médicos</h4>
                    </div>
                    <button 
                        onClick={() => setShowTrophies(true)}
                        className="w-full bg-slate-900 p-6 rounded-[2.5rem] border border-slate-800 flex items-center gap-6 group hover:translate-y-[-4px] transition-all shadow-xl shadow-indigo-900/10"
                    >
                        <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-600/30">
                            <Trophy size={28} />
                        </div>
                        <div className="flex-1 text-left">
                            <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Vitrina de Logros</div>
                            <div className="text-xl font-black text-white italic uppercase tracking-tighter">Colección de <span className="text-indigo-400">Medallas</span></div>
                        </div>
                        <ChevronRight size={24} className="text-slate-500" />
                    </button>
                    
                    <div className="flex gap-3 px-2">
                        {[1, 2, 3, 4, 5].map((idx) => {
                            const isCollected = progress.completedSubjects.length >= idx;
                            return (
                                <div key={idx} className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 ${
                                    isCollected ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg' : 'bg-slate-100 border-slate-200 text-slate-300'
                                }`}>
                                    <Medal size={20} className={isCollected ? 'animate-pulse' : ''} />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Specialized Certifications (Dynamic) */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center px-2">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Hitos de Aprendizaje</h4>
                    </div>
                    <div className="space-y-3">
                        {achievements.map((ach, i) => (
                            <div key={i} className={`flex items-center gap-4 p-4 rounded-[2.2rem] border transition-all ${
                                ach.unlocked 
                                    ? 'bg-white border-slate-200 shadow-sm' 
                                    : 'bg-slate-50 border-slate-100 opacity-60'
                            }`}>
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                                    ach.unlocked ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-400'
                                }`}>
                                    <ach.icon size={24} />
                                </div>
                                <div className="flex-1">
                                    <h5 className="font-black text-xs text-slate-800 uppercase tracking-tight">{ach.title}</h5>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight leading-tight mt-0.5">{ach.desc}</p>
                                </div>
                                {ach.unlocked && (
                                    <div className="bg-emerald-50 text-emerald-500 p-1.5 rounded-xl">
                                        <CheckCircle2 size={14} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* System Activity */}
                <div className="bg-slate-900 p-6 rounded-[2.5rem] text-white overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-300">Terminal de Progreso</span>
                        </div>
                        <div className="flex justify-between items-end mb-2">
                            <div className="text-3xl font-black italic tracking-tighter">{(progress.xp % 100)}<span className="text-base font-normal text-indigo-400 ml-1">/100 XP</span></div>
                            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest text-right">Faltan {100 - (progress.xp % 100)} XP <br/>para el siguiente rango</div>
                        </div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${progress.xp % 100}%` }}
                                className="h-full bg-indigo-500 rounded-full" 
                            />
                        </div>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="pt-4 pb-12">
                    <button 
                        onClick={handleReset}
                        className={`w-full flex items-center justify-center gap-2 p-5 rounded-[2rem] border-2 transition-all active:scale-95 font-black uppercase text-[12px] tracking-widest ${
                            isConfirmingReset 
                                ? 'bg-rose-500 border-rose-600 text-white shadow-lg shadow-rose-200' 
                                : 'border-rose-100 text-rose-500 hover:bg-rose-50 hover:border-rose-200'
                        }`}
                    >
                        {isConfirmingReset ? <AlertCircle size={18} /> : <RotateCcw size={18} />}
                        {isConfirmingReset ? '¿ESTÁS SEGURO? CONFIRMAR' : 'REINICIAR TODO EL PROGRESO'}
                    </button>
                    <p className="text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-4 leading-relaxed">
                        {isConfirmingReset ? '⚠ SE BORRARÁ TU AVANCE, LOGROS Y RACHA' : 'ESTA ACCIÓN REINICIARÁ TODO EL MÓDULO DE APRENDIZAJE'}
                    </p>
                    {isConfirmingReset && (
                        <button 
                            onClick={() => setIsConfirmingReset(false)}
                            className="w-full mt-4 text-[10px] font-black text-rose-400 uppercase tracking-widest hover:text-rose-600 underline underline-offset-4"
                        >
                            No, cancelar y volver
                        </button>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {showTrophies && (
                    <TrophyCaseView onClose={() => setShowTrophies(false)} />
                )}
            </AnimatePresence>
        </motion.div>
    );
};

// --- View: Dashboard (Duolingo Style) ---

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const DashboardView = ({ onStartModule, onStartFault, onStartSurvival }: { onStartModule: (id: string) => void, onStartFault: (fault: any) => void, onStartSurvival: () => void }) => {
  const { progress } = useProgress();

  return (
    <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="p-6 space-y-12 max-w-3xl mx-auto pb-32 h-full overflow-y-auto no-scrollbar"
    >
      <motion.section variants={itemVariants}>
        <div className="flex justify-between items-end mb-8 px-2">
            <div>
                <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[8px] sm:text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] block mb-1"
                >
                    Terminal de Comando
                </motion.span>
                <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display uppercase tracking-tighter italic leading-none">Bio<span className="text-indigo-600">Engine</span></h2>
            </div>
            <div className="text-right">
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1">Estatus del Sistema</span>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border-2 border-slate-100 shadow-sm">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-black text-slate-800 uppercase tracking-tight">En Línea</span>
                </div>
            </div>
        </div>

        {/* Tactical Status Card */}
        <div className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] shadow-xl border-b-[8px] border-slate-100 border-2 border-slate-100 bg-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full translate-x-1/3 -translate-y-1/3 blur-[80px]" />
            
            <div className="relative z-10 p-7 sm:p-10 flex flex-col gap-6 text-slate-800 text-center sm:text-left sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col items-center sm:items-start gap-4">
                    <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-600/30 border-b-4 border-indigo-800">
                        <Zap size={28} className="text-white" />
                    </div>
                    <div>
                        <h3 className="font-black text-xl text-slate-800 uppercase leading-none tracking-tight">Proyecto: Maestría</h3>
                        <p className="text-indigo-500 text-[9px] font-black uppercase tracking-[0.2em] mt-1">Siguiente Hito: Ingeniería II</p>
                    </div>
                </div>

                <div className="space-y-3 min-w-[200px]">
                    <div className="flex justify-between items-end px-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Integración</span>
                        <span className="text-2xl font-black italic text-slate-800 tracking-tighter">{(progress.xp % 100)}%</span>
                    </div>
                    <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-1">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${progress.xp % 100}%` }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            className="h-full bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.3)] relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
      </motion.section>

      {/* Daily Survival Challenge */}
      <motion.section variants={itemVariants}>
        <div className="bg-gradient-to-br from-rose-600 to-rose-700 p-1 rounded-[2.5rem] shadow-2xl shadow-rose-500/20 group cursor-pointer" onClick={onStartSurvival}>
            <div className="bg-white p-8 rounded-[2.4rem] border border-slate-100 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-rose-50 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl" />
                <div className="w-16 h-16 bg-rose-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-rose-600/30 group-hover:scale-110 transition-transform">
                    <AlertTriangle size={32} strokeWidth={2.5} className="animate-pulse" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                    <span className="text-[9px] font-black text-rose-500 uppercase tracking-[0.3em] block mb-1">Desafío Diario</span>
                    <h4 className="text-2xl font-black text-slate-800 uppercase tracking-tighter italic leading-none mb-2">Fallo Crítico <span className="text-rose-500">30s</span></h4>
                    <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest leading-relaxed">Repara el sistema médico bajo presión antes de que las vidas se agoten.</p>
                </div>
                <div className="bg-rose-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-rose-600/40 hover:bg-rose-500 transition-colors">
                    Iniciar
                </div>
            </div>
        </div>
      </motion.section>

      {/* Grid of Specialized Systems */}
      <motion.section variants={itemVariants}>
        <div className="flex justify-between items-center mb-8 px-2">
            <div>
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-[0.3em] mb-1">Módulos de Operación</h3>
                <div className="h-1 w-12 bg-indigo-600 rounded-full" />
            </div>
            <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-widest">Activos</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
                { id: 'academy', icon: GraduationCap, label: 'Academia Técnica', color: 'bg-white border-slate-200', text: 'text-rose-600', iconBg: 'bg-rose-500', desc: 'Morfología e Imagen' },
                { id: 'sim', icon: Waves, label: 'Simulador de Señales', color: 'bg-white border-slate-200', text: 'text-slate-800', iconBg: 'bg-slate-800', desc: 'Análisis Real-Time' },
                { id: 'lab', icon: FlaskConical, label: 'Laboratorio Técnico', color: 'bg-white border-slate-200', text: 'text-emerald-600', iconBg: 'bg-emerald-500', desc: 'Prototipado Virtual' },
                { id: 'library', icon: Database, label: 'Biblioteca Médica', color: 'bg-white border-slate-200', text: 'text-amber-600', iconBg: 'bg-amber-500', desc: 'Base de Datos Técnica' },
            ].map(cat => (
                <motion.div 
                    whileHover={{ y: -6, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    key={cat.id} 
                    className={`p-6 sm:p-8 rounded-[2.5rem] sm:rounded-[3.5rem] border-2 border-b-[10px] shadow-2xl group cursor-pointer flex flex-col gap-4 sm:gap-6 ${cat.color} ${cat.id === 'sim' ? 'duo-card-shadow' : ''}`}
                    onClick={() => onStartModule(cat.id)}
                >
                    <div className={`${cat.iconBg} w-14 h-14 sm:w-16 sm:h-16 rounded-[2rem] flex items-center justify-center text-white shadow-xl transition-transform group-hover:rotate-12`}>
                        <cat.icon size={cat.id === 'sim' ? 28 : 28} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h4 className={`text-base font-black uppercase tracking-tighter italic leading-tight mb-1.5 ${cat.text}`}>{cat.label}</h4>
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{cat.desc}</p>
                    </div>
                    <div className={`flex items-center gap-2 pt-2.5 border-t ${cat.id === 'sim' ? 'border-white/10' : 'border-slate-100'}`}>
                        <div className="flex -space-x-1">
                            {[1, 2, 3].map(i => (
                                <div key={i} className={`w-2.5 h-2.5 rounded-full ${cat.id === 'sim' ? 'bg-indigo-400/30' : 'bg-slate-200'}`} />
                            ))}
                        </div>
                        <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Nivel II</span>
                    </div>
                </motion.div>
            ))}
        </div>
      </motion.section>

      {/* Quick Access Faults */}
      <motion.section variants={itemVariants} className="space-y-6">
        <div className="flex justify-between items-center px-2">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-[0.3em]">Casos Pendientes</h3>
            <span className="text-indigo-600 animate-pulse"><Zap size={16} /></span>
        </div>
        <div className="space-y-4">
            {FAULT_CASES.slice(0, 3).map(fault => (
                <motion.div 
                   key={fault.id}
                   whileHover={{ x: 4 }}
                   onClick={() => onStartFault(fault)}
                   className="bg-white p-6 rounded-[2.5rem] border-2 border-slate-100 shadow-xl flex items-center gap-6 cursor-pointer group"
                >
                    <div className="w-16 h-16 bg-rose-500 rounded-3xl flex items-center justify-center text-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform">
                        <AlertTriangle size={32} strokeWidth={2.5} />
                    </div>
                    <div className="flex-1">
                        <span className="text-[8px] font-black text-rose-500 uppercase tracking-widest mb-1 block">Emergencia Técnica</span>
                        <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">{fault.title}</h4>
                        <div className="flex items-center gap-3 mt-1">
                            <span className="text-[9px] font-bold text-slate-400">Riesgo: {fault.difficulty}</span>
                            <div className="w-1 h-1 bg-slate-200 rounded-full" />
                            <span className="text-[9px] font-bold text-indigo-600">Recompensa: +350 XP</span>
                        </div>
                    </div>
                    <ChevronRight size={24} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
                </motion.div>
            ))}
        </div>
      </motion.section>
    </motion.div>
  );
};


// --- View: Learning Path (Duolingo Style Nodes) ---

const LearnPathView = ({ onStartLevel, onAcademyClick }: { onStartLevel: (level: any, subjectId: string, totalLevels: number) => void, onAcademyClick: () => void }) => {
  const { progress } = useProgress();

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="p-5 space-y-10 pb-32 h-full overflow-y-auto no-scrollbar bg-slate-50 relative"
    >
        {/* Engineering Background Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#4f46e5 2px, transparent 2px), linear-gradient(90deg, #4f46e5 2px, transparent 2px)', backgroundSize: '50px 50px' }} />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

        {/* Global Progress Header */}
        <div className="relative z-10 flex flex-col justify-between items-start gap-4 px-2">
            <div className="relative">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: 24 }}
                    className="h-1 bg-indigo-600 mb-2 rounded-full"
                />
                <motion.span 
                    initial={{ x: -15, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-[9px] font-black text-indigo-600 uppercase tracking-[0.3em] block mb-0.5"
                >
                    BioMedix Academy // Core_Path
                </motion.span>
                <motion.h2 
                    initial={{ x: -15, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl font-black text-slate-800 tracking-tighter uppercase italic leading-[1]"
                >
                    Ruta de <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">Certificación</span>
                </motion.h2>

                <motion.button
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onAcademyClick}
                    className="mt-6 flex items-center gap-3 bg-rose-500 text-white px-5 py-3 rounded-[1.5rem] border-b-[5px] border-rose-700 shadow-xl active:translate-y-1 active:border-b-0 transition-all group"
                >
                    <GraduationCap size={18} />
                    <div className="text-left">
                        <span className="block text-[8px] font-black uppercase tracking-widest leading-none mb-1">Entrenamiento Libre</span>
                        <span className="block text-[7px] font-bold opacity-80 uppercase tracking-widest">Laboratorio de Especialidades</span>
                    </div>
                </motion.button>
            </div>
            <div className="flex flex-col items-end gap-4 w-full">
                <div className="bg-slate-900 p-4 rounded-3xl border-b-[6px] border-black shadow-2xl flex items-center gap-4 group w-full">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
                        <Zap size={18} />
                    </div>
                    <div>
                        <span className="text-[8px] font-black text-indigo-300/60 uppercase tracking-widest block mb-0.5">Puntos Totales</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-black text-white leading-none tracking-tighter">{progress.xp}</span>
                            <span className="text-indigo-400 font-black text-[9px] uppercase italic">XP</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full">
                    <div className="flex-1 bg-white p-4 rounded-3xl border-b-4 border-slate-200 shadow-sm flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                            <Flame size={16} />
                        </div>
                        <div>
                            <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest block">Racha Actual</span>
                            <span className="text-lg font-black text-slate-800 leading-none">{progress.streak || 0} Días</span>
                        </div>
                    </div>
                    <div className="flex-1 bg-white p-4 rounded-3xl border-b-4 border-slate-200 shadow-sm flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                            <Star size={16} />
                        </div>
                        <div>
                            <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest block">Logros</span>
                            <span className="text-lg font-black text-slate-800 leading-none">{progress.achievements?.length || 0}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Pathboard Modules */}
        <div className="space-y-32 sm:space-y-40 relative z-10 px-4 sm:px-0">
            {SUBJECTS.map((subject, sIdx) => {
                const allLevels = SUBJECTS.flatMap(s => s.levels);

                return (
                    <motion.div 
                        key={subject.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Phase Title Card */}
                        <div className="flex items-center gap-4 sm:gap-8 mb-12 sm:mb-16 relative">
                            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-slate-950 rounded-[1.5rem] sm:rounded-[2.5rem] flex items-center justify-center text-indigo-400 shadow-2xl border-b-[8px] sm:border-b-[12px] border-black font-black text-lg sm:text-2xl italic ring-[8px] sm:ring-[12px] ring-slate-50 relative z-10">
                                0{sIdx + 1}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl sm:text-3xl font-black text-slate-900 uppercase tracking-tighter italic leading-none mb-1">{subject.title}</h3>
                                <div className="flex items-center gap-3">
                                    <span className="text-[8px] sm:text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">{subject.levels.length} Protocolos</span>
                                    <div className="h-0.5 flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                                </div>
                            </div>
                        </div>

                        {/* Node Path Container */}
                        <div className="relative w-full flex flex-col items-center gap-24 sm:gap-32">
                            {subject.levels.map((lvl, i) => {
                                const isCompleted = progress.completedLessons.includes(lvl.id);
                                const absoluteIdx = allLevels.findIndex(aL => aL.id === lvl.id);
                                const prevLevelId = absoluteIdx > 0 ? allLevels[absoluteIdx - 1].id : null;
                                const isUnlocked = absoluteIdx === 0 || (prevLevelId && progress.completedLessons.includes(prevLevelId));
                                const isCurrent = isUnlocked && !isCompleted;
                                
                                // Responsive snake pattern
                                const column = i % 3;
                                const shiftMobile = column === 0 ? '-30px' : column === 1 ? '0px' : '30px';
                                const shiftDesktop = column === 0 ? '-80px' : column === 1 ? '0px' : '80px';

                                return (
                                    <motion.div 
                                        key={lvl.id}
                                        className="flex flex-col items-center relative"
                                        style={{ 
                                            transform: `translateX(var(--node-shift))` 
                                        } as any}
                                    >
                                        <style>{`
                                            div { --node-shift: ${shiftMobile}; }
                                            @media (min-width: 640px) { div { --node-shift: ${shiftDesktop}; } }
                                        `}</style>
                                        {/* Connector Cable */}
                                        {absoluteIdx < allLevels.length - 1 && (
                                            <div className="absolute top-20 sm:top-28 left-1/2 -translate-x-1/2 -z-10 w-8 flex flex-col items-center">
                                                <div className={`w-0.5 h-20 sm:h-32 ${isCompleted ? 'bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'bg-slate-200'} relative`}>
                                                    {isCompleted && (
                                                        <motion.div 
                                                            initial={{ top: 0 }}
                                                            animate={{ top: '100%' }}
                                                            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                                                            className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-indigo-400 rounded-full blur-[1px]"
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        <div className="relative group">
                                            {isCurrent && (
                                                <motion.div 
                                                    animate={{ y: [0, -4, 0] }}
                                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                                    className="absolute -top-8 sm:-top-12 left-1/2 -translate-x-1/2 bg-indigo-600 px-2.5 py-0.5 rounded-full shadow-xl text-[8px] font-black text-white uppercase tracking-[0.1em] z-20 whitespace-nowrap"
                                                >
                                                    En Curso
                                                </motion.div>
                                            )}

                                            <motion.button
                                                whileHover={isUnlocked ? { scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 } : {}}
                                                whileTap={isUnlocked ? { scale: 0.94 } : {}}
                                                onClick={() => isUnlocked && onStartLevel(lvl, subject.id, subject.levels.length)}
                                                className={`w-18 h-18 sm:w-28 sm:h-28 rounded-[2rem] sm:rounded-[3.2rem] border-b-[8px] sm:border-b-[16px] border-2 transition-all flex items-center justify-center shadow-2xl relative ${
                                                    isCompleted 
                                                        ? 'bg-emerald-500 border-emerald-700 text-white shadow-emerald-500/20' 
                                                        : isCurrent 
                                                            ? 'bg-white border-indigo-600 text-indigo-600 border-b-indigo-700 shadow-indigo-600/10' 
                                                            : 'bg-slate-200 border-slate-300 text-slate-400 border-b-slate-400'
                                                }`}
                                            >
                                                <div className={`absolute inset-1.5 sm:inset-3 rounded-full border-2 border-dashed ${isCurrent ? 'border-indigo-400 animate-spin-slow' : 'border-transparent'}`} />
                                                
                                                {progress.perfectLessons.includes(lvl.id) && (
                                                    <motion.div 
                                                        initial={{ scale: 0, y: 10 }}
                                                        animate={{ scale: 1, y: 0 }}
                                                        className="absolute -top-6 -right-2 sm:-top-10 sm:-right-4 bg-yellow-400 p-1.5 sm:p-2.5 rounded-2xl shadow-xl ring-4 ring-white z-30 rotate-12"
                                                    >
                                                        <Crown size={16} className="text-white sm:w-[24px] sm:h-[24px]" />
                                                    </motion.div>
                                                )}

                                                {isCompleted ? (
                                                    <CheckCircle2 size={28} className="sm:w-[42px] sm:h-[42px] strokeWidth={2.5} drop-shadow-lg" />
                                                ) : isCurrent ? (
                                                    <div className="relative">
                                                        <Rocket size={28} className="sm:w-[42px] sm:h-[42px] strokeWidth={2.5} text-indigo-600 drop-shadow-md" />
                                                        <motion.div 
                                                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                                                            transition={{ repeat: Infinity, duration: 2 }}
                                                            className="absolute inset-0 bg-duo-purple/20 blur-xl rounded-full"
                                                        />
                                                    </div>
                                                ) : (
                                                    <Target size={24} className="sm:w-[36px] sm:h-[36px] strokeWidth={2}" />
                                                )}

                                                <div className={`absolute -bottom-3 -right-0.5 sm:-bottom-6 sm:-right-2 px-1.5 py-0.5 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-2xl text-[8px] sm:text-[9px] font-black uppercase shadow-xl ring-2 sm:ring-4 ring-slate-50 ${
                                                    isUnlocked ? 'bg-slate-950 text-indigo-400' : 'bg-slate-200 text-slate-400'
                                                }`}>
                                                    {lvl.xp} XP
                                                </div>
                                            </motion.button>
                                            
                                            <div className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 w-40 text-center pointer-events-none`}>
                                                <h4 className={`text-[10px] font-black uppercase tracking-tight leading-tight mb-1 ${isCurrent ? 'text-indigo-600' : 'text-slate-600'}`}>
                                                    {lvl.title}
                                                </h4>
                                                {isCompleted && <span className="text-[7px] font-black text-emerald-500 uppercase tracking-widest block">✓</span>}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                );
            })}
        </div>
    </motion.div>
  );
};

// --- View: Interactive Lesson (// --- Theory Data for Lessons ---

const LESSON_THEORY: Record<string, { title: string, content: string[], specs: string[], image?: string }> = {
    'e1': {
        title: 'Fundamentos de Electricidad',
        content: [
            'La ingeniería clínica requiere un dominio profundo de la electricidad. La corriente (I) es el flujo de carga, mientras que el voltaje (V) es la presión que impulsa ese flujo.',
            'La Ley de Ohm (V = I * R) es la piedra angular del diseño de dispositivos médicos.'
        ],
        specs: ['Unidad de Voltaje: Voltio (V)', 'Unidad de Corriente: Amperio (A)', 'Unidad de Resistencia: Ohmio (Ω)']
    },
    'e2': {
        title: 'Resistencias y Código de Colores',
        content: [
            'Las resistencias limitan el paso de corriente para proteger componentes sensibles como microcontroladores.',
            'El código de colores permite identificar valores sin necesidad de multímetros en el campo.'
        ],
        specs: ['TOLERANCIA: Margen de error', 'WATTAGE: Capacidad de disipar calor', 'SERIE: Rt = R1 + R2 + ...']
    },
    'm1': {
        title: 'Bioelectricidad Celular',
        content: [
            'El cuerpo humano genera señales eléctricas a través del intercambio iónico en las membranas celulares.',
            'La bomba Sodio-Potasio mantiene el potencial de reposo necesario para el funcionamiento neuronal y muscular.'
        ],
        specs: ['POTENCIAL DE REPOSO: ~ -70mV', 'DESPOLARIZACIÓN: Entrada masiva de Na+', 'REPOLARIZACIÓN: Salida de K+']
    },
    'im1': {
        title: 'Física de Rayos X',
        content: [
            'Los Rayos X son fotones de alta energía producidos por el frenado de electrones acelerados (Bremsstrahlung).',
            'La interacción con el tejido depende de la densidad atómica, creando el contraste necesario para el diagnóstico.'
        ],
        specs: ['kVp: Controla la penetración', 'mAs: Controla la cantidad de fotones', 'RADIACIÓN IONIZANTE: Capaz de arrancar electrones']
    },
    's1': {
        title: 'Corrientes de Fuga',
        content: [
            'En entornos clínicos, las corrientes de fuga son descargas no deseadas que pueden atravesar al paciente.',
            'El microshock es especialmente peligroso en pacientes con catéteres directos al corazón, donde incluso 10µA pueden causar fibrilación.'
        ],
        specs: ['TIPO B: Parte aplicada no aislada', 'TIPO BF: Parte aplicada flotante', 'TIPO CF: Protección cardíaca directa']
    }
};

const LessonView = ({ level, subjectId, totalLevels, onClose, onComplete }: { level: any, subjectId: string, totalLevels: number, onClose: () => void, onComplete: (xp: number) => void }) => {
    const { completeLesson, useLife, progress: userProgress } = useProgress();
    const [viewMode, setViewMode] = useState<'theory' | 'quiz'>('theory');
    
    const theory = LESSON_THEORY[level.id] || { 
        title: level.title, 
        content: ['Información técnica para este módulo.', 'Estudia los conceptos clave antes de la evaluación.'],
        specs: ['Nivel: Estándar', 'Certificación: Requerida']
    };

    const questions = level.questions && level.questions.length > 0 ? level.questions : [
        { type: 'choice', q: '¿Qué mide un Monitor de Signos Vitales?', options: ['Frecuencia cardíaca', 'Presión atmosférica', 'Nivel de gasolina'], correct: 0 }
    ];
    
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [status, setStatus] = useState<'idle' | 'correct' | 'wrong' | 'finished' | 'failed'>('idle');
    const [mistakes, setMistakes] = useState(0);
    const [showCorrect, setShowCorrect] = useState(false);
    
    // Randomization state for quiz options
    const [shuffledOptions, setShuffledOptions] = useState<{opt: string, originalIdx: number}[]>([]);

    useEffect(() => {
        if (questions[currentIdx]) {
            const opts = questions[currentIdx].options.map((opt: string, idx: number) => ({ opt, originalIdx: idx }));
            // Fisher-Yates Shuffle
            for (let i = opts.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [opts[i], opts[j]] = [opts[j], opts[i]];
            }
            setShuffledOptions(opts);
            setSelected(null);
            setStatus('idle');
        }
    }, [currentIdx]);

    const quizProgress = Math.round(((currentIdx) / questions.length) * 100);
    const finalPrecision = Math.max(0, Math.round(((questions.length - mistakes) / questions.length) * 100));

    const handleVerify = () => {
        if (selected === null) return;
        const isCorrect = shuffledOptions[selected].originalIdx === questions[currentIdx].correct;
        if (isCorrect) {
            setStatus('correct');
            soundService.play('correct');
        } else {
            setStatus('wrong');
            setShowCorrect(true);
            setMistakes(prev => prev + 1);
            useLife();
            soundService.play('wrong');
        }
    };

    useEffect(() => {
        if (status === 'wrong' && userProgress.lives === 0) {
            const timer = setTimeout(() => {
                setStatus('failed');
                soundService.play('error');
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [status, userProgress.lives]);

    const next = () => {
        if (currentIdx < questions.length - 1) {
            setCurrentIdx(prev => prev + 1);
            setSelected(null);
            setStatus('idle');
            setShowCorrect(false);
            soundService.play('click');
        } else if (status !== 'finished' && status !== 'failed_precision') {
            if (finalPrecision >= 50) {
                setStatus('finished');
                if (finalPrecision === 100) {
                    soundService.play('crown');
                } else {
                    soundService.play('success');
                }
            } else {
                setStatus('failed_precision');
                soundService.play('error');
            }
        } else {
            if (status === 'finished') {
                completeLesson(level.id, subjectId, totalLevels, finalPrecision === 100);
                onComplete(level.xp);
            }
            onClose();
        }
    };

    if (status === 'failed_precision') {
        return (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-white z-[300] flex flex-col items-center justify-center p-8 text-center"
            >
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#f43f5e 2px, transparent 2px), linear-gradient(90deg, #f43f5e 2px, transparent 2px)', backgroundSize: '50px 50px' }} />
                
                <div className="max-w-md w-full">
                    <div className="bg-white p-10 rounded-[3.5rem] border-2 border-rose-100 shadow-2xl relative overflow-hidden mb-8">
                        <div className="w-24 h-24 bg-rose-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-rose-200">
                            <AlertCircle size={48} className="text-white" />
                        </div>

                        <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter italic mb-4">Precisión <span className="text-rose-500">Insuficiente</span></h2>
                        
                        <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 mb-8">
                            <span className="block text-4xl font-black text-rose-500">{finalPrecision}%</span>
                            <span className="text-[10px] font-black text-rose-400 uppercase tracking-[0.2em] mt-1">Necesitas al menos 50%</span>
                        </div>

                        <p className="text-slate-500 font-medium text-sm leading-relaxed mb-2">
                            Debes repasar el material y obtener una puntuación más alta para certificar este módulo.
                        </p>
                    </div>

                    <button 
                        onClick={onClose}
                        className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black text-xl uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-800 transition-all active:translate-y-2 border-b-8 border-black"
                    >
                        Reintentar Módulo
                    </button>
                </div>
            </motion.div>
        );
    }

    if (status === 'finished') {
        return (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-slate-50 z-[300] flex flex-col items-center justify-center p-8 text-center"
            >
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#4f46e5 2px, transparent 2px), linear-gradient(90deg, #4f46e5 2px, transparent 2px)', backgroundSize: '50px 50px' }} />
                
                <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="max-w-md w-full"
                >
                    <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200 shadow-2xl relative overflow-hidden mb-8">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-full translate-x-20 -translate-y-20" />
                        
                        {finalPrecision === 100 && (
                            <motion.div 
                                initial={{ scale: 0, rotate: -20 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="absolute top-10 right-10 z-10 w-16 h-16 bg-gradient-to-br from-amber-300 to-yellow-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white"
                            >
                                <Crown size={32} className="text-white drop-shadow-md" />
                            </motion.div>
                        )}

                        <div className="w-28 h-28 bg-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl rotate-3 transition-transform hover:rotate-6">
                            <Trophy size={56} className="text-white" />
                        </div>

                        <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tighter italic mb-2 leading-none">Módulo <span className="text-emerald-500">Certificado</span></h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-10">{level.title}</p>

                        <div className="grid grid-cols-2 gap-4 mb-2">
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <span className="block text-3xl font-black text-indigo-600">+{level.xp}</span>
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">XP Ganado</span>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <span className="block text-3xl font-black text-emerald-500">{finalPrecision}%</span>
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Precisión</span>
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={next}
                        className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black text-xl uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-800 transition-all active:translate-y-2 border-b-8 border-black"
                    >
                        Continuar
                    </button>
                </motion.div>
            </motion.div>
        );
    }

    return (
        <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            className="fixed inset-0 bg-slate-50 z-[280] flex flex-col overflow-hidden"
        >
            <AnimatePresence mode="wait">
                {viewMode === 'theory' ? (
                    <motion.div 
                        key="theory"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col p-4 sm:p-6 max-w-3xl mx-auto w-full pt-6 sm:pt-12 overflow-y-auto"
                    >
                        <div className="flex-1 flex flex-col gap-6 sm:gap-8 pb-32">
                            <div className="flex justify-between items-start gap-4">
                                <div>
                                    <span className="text-[9px] sm:text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] bg-indigo-50 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-indigo-100 inline-block mb-3 sm:mb-4">Manual de Entrenamiento</span>
                                    <h2 className="text-2xl sm:text-4xl font-black text-slate-800 tracking-tight leading-none uppercase italic">{theory.title}</h2>
                                </div>
                                <button onClick={onClose} className="p-2 sm:p-3 bg-white text-slate-400 rounded-xl sm:rounded-2xl border-2 border-slate-100 shadow-sm flex-shrink-0">
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="bg-white p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] border border-slate-200 shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-indigo-50 rounded-full translate-x-12 -translate-y-12" />
                                <div className="relative z-10 space-y-4 sm:space-y-6">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-600 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg">
                                        <BookOpen size={20} />
                                    </div>
                                    <div className="space-y-3 sm:space-y-4">
                                        {theory.content.map((p, i) => (
                                            <p key={i} className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed italic">{p}</p>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:gap-4">
                                <h4 className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2 flex items-center gap-2">
                                    <Settings size={12} /> Especificaciones Técnicas
                                </h4>
                                <div className="space-y-2 sm:space-y-3">
                                    {theory.specs.map((spec, i) => (
                                        <div key={i} className="bg-slate-900 p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2.2rem] flex items-center gap-3 sm:gap-4 text-white border-b-4 border-black">
                                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                                                <Zap size={14} />
                                            </div>
                                            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest">{spec}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl p-4 sm:p-8 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
                            <button 
                                onClick={() => setViewMode('quiz')}
                                className="w-full bg-indigo-600 text-white py-4 sm:py-6 rounded-xl sm:rounded-[2rem] font-black text-base sm:text-lg uppercase tracking-[0.2em] shadow-2xl duo-purple-shadow flex items-center justify-center gap-3 active:translate-y-2 transition-all border-b-6 sm:border-b-8 border-indigo-900"
                            >
                                Iniciar Evaluación <ChevronRight size={20} />
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="quiz"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex-1 flex flex-col h-full bg-white"
                    >
                        {/* Header / Progress */}
                        <div className="p-4 pt-6 flex items-center gap-4 max-w-3xl mx-auto w-full">
                            <button onClick={() => setViewMode('theory')} className="p-1.5 text-slate-400 hover:text-slate-900">
                                <ArrowLeft size={20} />
                            </button>
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${quizProgress}%` }}
                                    className="h-full bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.4)]"
                                />
                            </div>
                            <div className="flex items-center gap-1.5 bg-rose-50 px-2.5 py-1 rounded-xl border border-rose-100">
                                <Heart size={14} className="text-rose-500 fill-rose-500" />
                                <span className="text-xs font-black text-rose-600">{userProgress.lives}</span>
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col p-4 sm:p-6 max-w-3xl mx-auto w-full pt-2 sm:pt-4 overflow-y-auto no-scrollbar">
                            <div className="space-y-2 mb-4 sm:mb-6">
                                <span className="text-[9px] font-black text-indigo-600 uppercase tracking-[0.4em] bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 inline-block">Pregunta {currentIdx + 1}/{questions.length}</span>
                                <h2 className="text-xl sm:text-2xl font-black text-slate-800 leading-tight uppercase italic tracking-tighter">
                                    {questions[currentIdx].q}
                                </h2>
                            </div>

                            <div className="space-y-3 pb-32">
                                {shuffledOptions.map((item, i) => {
                                    const isSelected = selected === i;
                                    const isCorrect = item.originalIdx === questions[currentIdx].correct;
                                    const showAsCorrect = (status === 'correct' || status === 'wrong') && isCorrect;
                                    const showAsWrong = status === 'wrong' && isSelected && !isCorrect;

                                    return (
                                        <motion.button
                                            key={i}
                                            whileHover={{ x: status === 'idle' ? 4 : 0 }}
                                            whileTap={{ scale: status === 'idle' ? 0.98 : 1 }}
                                            onClick={() => status === 'idle' && setSelected(i)}
                                            disabled={status !== 'idle'}
                                            className={`w-full p-4 sm:p-6 text-left rounded-[1.5rem] border-2 transition-all flex items-center gap-3 sm:gap-4 ${
                                                showAsCorrect 
                                                    ? 'bg-emerald-50 border-emerald-500 shadow-lg shadow-emerald-500/10' 
                                                    : showAsWrong
                                                        ? 'bg-rose-50 border-rose-500 shadow-lg shadow-rose-500/10'
                                                        : isSelected 
                                                            ? 'bg-indigo-50 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-[1.01]' 
                                                            : 'bg-white border-slate-200 hover:border-slate-300 opacity-100'
                                            } ${status !== 'idle' && !showAsCorrect && !showAsWrong ? 'opacity-50' : ''}`}
                                        >
                                            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl border-b-4 border-2 flex items-center justify-center font-black text-sm sm:text-base ${
                                                showAsCorrect 
                                                    ? 'bg-emerald-500 border-emerald-700 text-white' 
                                                    : showAsWrong
                                                        ? 'bg-rose-500 border-rose-700 text-white'
                                                        : isSelected 
                                                            ? 'bg-indigo-500 border-indigo-700 text-white' 
                                                            : 'bg-slate-50 border-slate-200 text-slate-400'
                                            }`}>
                                                {String.fromCharCode(65 + i)}
                                            </div>
                                            <div className="flex-1">
                                                <span className={`block font-black text-[10px] sm:text-xs uppercase tracking-tight ${isSelected || showAsCorrect ? 'text-slate-900' : 'text-slate-600'}`}>{item.opt}</span>
                                                {showAsCorrect && status === 'wrong' && (
                                                    <span className="text-[7px] font-black text-emerald-600 uppercase tracking-widest animate-pulse">Respuesta Correcta</span>
                                                )}
                                            </div>
                                            {showAsCorrect && <CheckCircle2 size={16} className="text-emerald-500" />}
                                            {showAsWrong && <X size={16} className="text-rose-500" />}
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl p-4 sm:p-6 border-t-2 transition-colors duration-500 ${
                            status === 'correct' ? 'bg-emerald-50 border-emerald-200' : 
                            status === 'wrong' ? 'bg-rose-50 border-rose-200' : 'bg-white border-slate-100'
                        }`}>
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                <AnimatePresence>
                                    {(status === 'correct' || status === 'wrong') && (
                                        <motion.div 
                                            initial={{ y: 20, opacity: 0 }} 
                                            animate={{ y: 0, opacity: 1 }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className={`w-12 h-12 rounded-[1.5rem] flex items-center justify-center shadow-2xl border-b-4 ${
                                                status === 'correct' ? 'bg-emerald-500 border-emerald-700 text-white' : 'bg-rose-500 border-rose-700 text-white'
                                            }`}>
                                                {status === 'correct' ? <CheckCircle2 size={28} /> : <AlertCircle size={28} />}
                                            </div>
                                            <div className="text-left">
                                                <h4 className={`text-lg font-black uppercase tracking-tighter italic ${
                                                    status === 'correct' ? 'text-emerald-700' : 'text-rose-700'
                                                }`}>
                                                    {status === 'correct' ? 'Validación OK' : 'Fallo Crítico'}
                                                </h4>
                                                <p className={`text-[8px] font-black uppercase tracking-widest ${
                                                    status === 'correct' ? 'text-emerald-600/70' : 'text-rose-600/70'
                                                }`}>
                                                    {status === 'correct' ? 'Parámetro verificado por el sistema.' : 'Revisa los esquemas técnicos.'}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <button 
                                    onClick={status === 'idle' ? handleVerify : next}
                                    disabled={selected === null}
                                    className={`w-full sm:w-60 py-4 rounded-xl font-black text-lg uppercase tracking-[0.2em] shadow-2xl transition-all active:translate-y-2 border-b-8 ${
                                        status === 'idle'
                                            ? 'bg-slate-900 text-white border-black disabled:opacity-30 disabled:grayscale'
                                            : status === 'correct'
                                                ? 'bg-emerald-500 text-white border-emerald-700'
                                                : 'bg-rose-500 text-white border-rose-700'
                                    }`}
                                >
                                    {status === 'idle' ? 'Validar' : 'Siguiente'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

// --- View: Diagnostic Challenge ---

const DiagnosticView = ({ fault, onClose, onComplete }: { fault: any, onClose: () => void, onComplete: (xp: number) => void }) => {
    const [solved, setSolved] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [completedSteps, setCompletedSteps] = useState<string[]>([]);

    const handleAction = (step: any) => {
        if (completedSteps.includes(step.id)) return;

        if (step.correct) {
            soundService.play('correct');
            setCompletedSteps(prev => [...prev, step.id]);
            setErrorMsg(null);

            // Check if this step is the "solution" step
            if (step.feedback.toLowerCase().includes('éxito') || 
                step.feedback.toLowerCase().includes('correcto') ||
                step.feedback.toLowerCase().includes('magnífico')) {
                setTimeout(() => {
                    setSolved(true);
                    soundService.play('success');
                }, 800);
            }
        } else {
            setErrorMsg(step.feedback);
            soundService.play('wrong');
        }
    };

    return (
        <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-slate-100 z-[350] flex flex-col"
        >
             {/* Header */}
             <div className="bg-slate-900 px-5 py-4 flex justify-between items-center shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-indigo-500/10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(45deg, #4f46e5 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
                
                <button onClick={onClose} className="p-2 bg-white/10 rounded-xl text-white hover:bg-white/20 transition-all z-10">
                    <X size={18} />
                </button>
                <div className="flex flex-col items-center z-10">
                    <span className="text-[8px] font-black text-indigo-400 uppercase tracking-[0.3em]">Intervención Técnica</span>
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest mt-0.5 opacity-80">{fault.equipment}</span>
                </div>
                <div className="bg-rose-500/20 px-2 py-1 rounded-lg border border-rose-500/30 flex items-center gap-1.5 z-10 scale-90">
                    <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-black text-rose-500 uppercase">Emergencia</span>
                </div>
             </div>

             <div className="flex-1 overflow-y-auto p-5 space-y-6 pb-32 no-scrollbar">
                {/* Fault Summary Card */}
                <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full translate-x-16 -translate-y-16 blur-3xl opacity-50" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-slate-900 text-rose-500 rounded-2xl flex items-center justify-center shadow-xl italic font-black text-2xl">
                                !
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-800 tracking-tighter uppercase italic leading-none">{fault.title}</h3>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <span className="text-[8px] font-black bg-rose-500 text-white px-2 py-0.5 rounded-md uppercase tracking-widest shadow-md shadow-rose-500/20">Crítico</span>
                                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Nivel: {fault.difficulty}</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 italic text-xs text-slate-600 leading-relaxed font-bold tracking-tight">
                            "{fault.description}"
                        </div>
                    </div>
                </div>

                {/* Steps Section */}
                <div className="space-y-6">
                   <div className="flex justify-between items-center px-4">
                        <h4 className="font-black text-[10px] uppercase text-slate-400 tracking-[0.4em]">Protocolo de Contingencia</h4>
                        <Wrench size={14} className="text-indigo-600" />
                   </div>
                   
                   <div className="space-y-4">
                        {fault.steps.map((s: any, i: number) => (
                            <motion.button 
                                whileTap={{ scale: 0.98 }}
                                key={i}
                                onClick={() => handleAction(s)}
                                className={`w-full text-left p-6 rounded-[2.5rem] border transition-all backdrop-blur-sm group shadow-sm flex items-center gap-5 ${
                                    completedSteps.includes(s.id) 
                                        ? 'bg-emerald-50 border-emerald-200' 
                                        : 'bg-white/80 border-slate-200 hover:border-indigo-400 hover:bg-white'
                                }`}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-[10px] font-black transition-all shadow-inner ${
                                    completedSteps.includes(s.id)
                                        ? 'bg-emerald-500 text-white'
                                        : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white'
                                }`}>
                                    {completedSteps.includes(s.id) ? <Check size={18} strokeWidth={4} /> : String(i + 1).padStart(2, '0')}
                                </div>
                                <p className={`flex-1 font-black text-xs uppercase tracking-tight leading-snug ${
                                    completedSteps.includes(s.id) ? 'text-emerald-700' : 'text-slate-700'
                                }`}>{s.text}</p>
                                {!completedSteps.includes(s.id) && <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />}
                            </motion.button>
                        ))}
                   </div>
                </div>

                {/* Feedback Toast */}
                <AnimatePresence>
                    {errorMsg && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-slate-900 p-6 rounded-3xl text-white shadow-2xl flex items-start gap-4 border-l-8 border-rose-500"
                        >
                            <AlertCircle size={24} className="text-rose-500 shrink-0 mt-0.5" />
                            <div>
                                <h5 className="font-black text-[9px] uppercase tracking-widest mb-1 text-rose-500">Error en Protocolo</h5>
                                <p className="text-xs font-bold text-white/90 leading-relaxed uppercase tracking-tighter italic">{errorMsg}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
             </div>

             <AnimatePresence>
                {solved && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 bg-slate-900/40 z-[300] flex items-center justify-center p-8 backdrop-blur-sm"
                    >
                        <motion.div 
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white w-full max-w-sm p-10 rounded-[4rem] text-center border border-slate-200 shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-emerald-400 via-indigo-500 to-emerald-400 animate-gradient-x" />
                            <div className="w-24 h-24 bg-emerald-500 text-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-3">
                                <Trophy size={56} />
                            </div>
                            <h3 className="text-4xl font-black text-slate-800 mb-2 uppercase tracking-tighter italic leading-none">Caso <span className="text-emerald-500">Resuelto</span></h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-10 leading-relaxed px-6 opacity-60">
                                Diagnóstico validado y corrección técnica aplicada. Equipamiento normalizado.
                            </p>
                            
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center justify-center gap-3 mb-10 shadow-inner">
                                <Sparkles size={20} className="text-indigo-500 animate-bounce" />
                                <span className="text-xl font-black italic italic tracking-tighter text-slate-800">+350 XP CREDENCIAL</span>
                            </div>

                            <button 
                                onClick={() => {
                                    onComplete(350);
                                    onClose();
                                }}
                                className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-2xl"
                            >
                                Siguiente Misión
                            </button>
                        </motion.div>
                    </motion.div>
                )}
             </AnimatePresence>
        </motion.div>
    );
};

// --- View: Signal Simulator (Advanced) ---

const SignalSimulatorView = ({ survivalMode = false, onSurvivalEnd }: { survivalMode?: boolean, onSurvivalEnd?: (success: boolean) => void }) => {
    const [bpm, setBpm] = useState(72);
    const [noise, setNoise] = useState(0.02);
    const [amplitude, setAmplitude] = useState(1.0);
    const [rhythm, setRhythm] = useState('NORMAL');
    const [isAlarmActive, setIsAlarmActive] = useState(false);
    const [sweep, setSweep] = useState(25);
    const [gain, setGain] = useState(1);
    const [data, setData] = useState<any[]>([]);
    const [respRate, setRespRate] = useState(16);
    const [spo2Val, setSpo2Val] = useState(98);
    const [temp, setTemp] = useState(37.0);
    const [nibp, setNibp] = useState({ sys: 120, dia: 80 });
    
    const [isFrozen, setIsFrozen] = useState(false);
    
    // Survival Mode States
    const [timeLeft, setTimeLeft] = useState(30);
    const [targetBpm, setTargetBpm] = useState(72);
    const [isStabilized, setIsStabilized] = useState(false);
    const [stabilizationProgress, setStabilizationProgress] = useState(0);
    
    const timeRef = useRef(0);
    const bufferRef = useRef<any[]>([]);

    // Survival Mode Timer and Random Failure
    useEffect(() => {
        if (!survivalMode) {
            // Reset states when mode ends
            setStabilizationProgress(0);
            setIsStabilized(false);
            setTimeLeft(30);
            return;
        }
        
        // Setup initial survival values
        const target = 65 + Math.floor(Math.random() * 50);
        setTargetBpm(target);
        setBpm(165);
        setRhythm('SHOCK');
        setStabilizationProgress(0);
        setIsStabilized(false);
        setTimeLeft(30);
        
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    onSurvivalEnd?.(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [survivalMode]);

    // Check for stabilization in survival mode
    useEffect(() => {
        if (!survivalMode || isStabilized) return;
        
        const diff = Math.abs(bpm - targetBpm);
        const checkInterval = setInterval(() => {
            if (diff < 8) {
                setStabilizationProgress(prev => {
                    const next = Math.min(prev + 10, 100);
                    if (next === 100 && !isStabilized) {
                        setIsStabilized(true);
                        setTimeout(() => onSurvivalEnd?.(true), 1500);
                        clearInterval(checkInterval);
                    }
                    return next;
                });
            } else {
                setStabilizationProgress(prev => Math.max(0, prev - 20));
            }
        }, 300);

        return () => clearInterval(checkInterval);
    }, [bpm, targetBpm, survivalMode, isStabilized]);

    // Enhanced Arrhythmia and Clinical Presets
    const presets: Record<string, { bpm: number, amplitude: number, noise: number, resp?: number, spo2?: number, temp?: number, sys?: number, dia?: number }> = {
        'NORMAL': { bpm: 72, amplitude: 1.0, noise: 0.02, resp: 16, spo2: 98, temp: 36.8, sys: 120, dia: 80 },
        'TAQUICARDIA': { bpm: 155, amplitude: 0.9, noise: 0.05, resp: 24, spo2: 96, temp: 37.5, sys: 140, dia: 95 },
        'BRADICARDIA': { bpm: 42, amplitude: 1.1, noise: 0.02, resp: 10, spo2: 94, temp: 36.2, sys: 95, dia: 60 },
        'ARRITMIA': { bpm: 88, amplitude: 1.0, noise: 0.15, resp: 18, spo2: 97, temp: 36.8, sys: 120, dia: 80 },
        'SHOCK': { bpm: 160, amplitude: 0.7, noise: 0.08, resp: 32, spo2: 90, temp: 38.5, sys: 75, dia: 45 },
        'FALLO_RESP': { bpm: 52, amplitude: 0.8, noise: 0.04, resp: 6, spo2: 75, temp: 37.0, sys: 90, dia: 55 }
    };

    const handlePreset = (p: string) => {
        const pr = presets[p];
        setRhythm(p);
        setBpm(pr.bpm);
        setAmplitude(pr.amplitude);
        setNoise(pr.noise);
        if (pr.resp) setRespRate(pr.resp);
        if (pr.spo2) setSpo2Val(pr.spo2);
        if (pr.temp) setTemp(pr.temp);
        if (pr.sys && pr.dia) setNibp({ sys: pr.sys, dia: pr.dia });
    };

    const getAlarmStatus = (val: number, low: number, high: number) => {
        if (val < low) return 'LOW';
        if (val > high) return 'HIGH';
        return 'NORMAL';
    };

    // Physiological Logic Engine (Enhanced for better interdependency and stability)
    useEffect(() => {
        const timer = setInterval(() => {
            if (isFrozen) return;

            // 1. Temperature vs Metabolism (Fever increases BPM and RESP slowly)
            if (temp > 38) {
                setBpm(prev => Math.min(prev + 0.2, 160));
                setRespRate(prev => Math.min(prev + 0.1, 35));
            } else if (temp < 36) {
                setBpm(prev => Math.max(prev - 0.2, 45));
                setRespRate(prev => Math.max(prev - 0.1, 8));
            }

            // 2. Hypoxia Compensation (Low SpO2 increases RESP rate - Tachypnea)
            if (spo2Val < 92) {
                setRespRate(prev => Math.min(prev + 0.3, 45));
                // Severe hypoxia eventually decreases BPM (Bradycardia of near-death)
                if (spo2Val < 75) {
                    setBpm(prev => Math.max(prev - 0.4, 30));
                }
            }

            // 3. Respiratory influence on SpO2 (Low RESP causes Hypoxia)
            if (respRate < 10) {
                setSpo2Val(prev => Math.max(prev - 0.2, 60));
            } else if (respRate > 12 && spo2Val < 98) {
                // Recovery of SpO2 if ventilation is adequate
                setSpo2Val(prev => Math.min(prev + 0.1, 99));
            }

            // 4. Blood Pressure vs Heart Rate (Baroreflex)
            // Hypotension causes Tachycardia
            if (nibp.sys < 90) {
                setBpm(prev => Math.min(prev + 0.4, 150));
            } 
            // Severe Hypertension might cause slight Bradycardia (Reflex)
            else if (nibp.sys > 170) {
                setBpm(prev => Math.max(prev - 0.2, 50));
            }

            // 5. Cardiac Output influence on Pressure (Simplified)
            // Extreme Tachycardia eventually types out heart, lowering pressure
            if (bpm > 160) {
                setNibp(prev => ({ 
                    sys: Math.max(prev.sys - 0.3, 60), 
                    dia: Math.max(prev.dia - 0.2, 40) 
                }));
            } else if (bpm > 120) {
                // Moderate tachycardia increases pressure
                setNibp(prev => ({ 
                    sys: Math.min(prev.sys + 0.1, 180), 
                    dia: Math.min(prev.dia + 0.1, 110) 
                }));
            }

        }, 1000);

        return () => clearInterval(timer);
    }, [temp, respRate, nibp, spo2Val, bpm, isFrozen]);

    // Real-time wave loop (improved for smoothness)
    useEffect(() => {
        const interval = setInterval(() => {
            if (isFrozen) return;
            
            timeRef.current += 0.04; // Smoother time step
            const t = timeRef.current;
            const f = bpm / 60;
            const rf = respRate / 60;
            
            let ecgBase = 0;
            const phase = (f * t) % 1;
            
            // ECG Morphology (Lead II)
            if (phase > 0.05 && phase < 0.12) ecgBase += 0.1 * Math.sin(Math.PI * ((phase - 0.05) / 0.07));
            if (phase > 0.15 && phase < 0.22) {
                const qrs = (phase - 0.15) / 0.07;
                if (qrs < 0.2) ecgBase -= 0.2;
                else if (qrs < 0.5) ecgBase += 1.2;
                else if (qrs < 0.8) ecgBase -= 0.3;
            }
            if (phase > 0.4 && phase < 0.65) ecgBase += 0.25 * Math.sin(Math.PI * ((phase - 0.4) / 0.25));
            
            if (rhythm === 'ARRITMIA') ecgBase += (Math.random() - 0.5) * 0.5;

            const n = (Math.random() - 0.5) * noise;
            const ecg = (ecgBase * amplitude + n) * gain;
            
            // Plethysmograph (SpO2) influenced by BPM
            const spo2Wave = (0.4 * Math.sin(2 * Math.PI * f * t) + 0.1 * Math.sin(4 * Math.PI * f * t + 1.2) + 0.5) * (spo2Val / 100);
            
            // Respiratory Wave
            const resp = (0.5 * Math.sin(2 * Math.PI * rf * t) + 0.5) + n * 0.2;

            const newPoint = { ecg, spo2: spo2Wave, resp, time: t.toFixed(2) };
            
            bufferRef.current = [...bufferRef.current, newPoint].slice(-80);
            setData([...bufferRef.current]);
        }, 40);

        return () => clearInterval(interval);
    }, [bpm, noise, amplitude, rhythm, gain, respRate, spo2Val, isFrozen]);

    useEffect(() => {
        setIsAlarmActive(bpm > 150 || bpm < 50 || spo2Val < 90 || nibp.sys < 90 || nibp.sys > 180);
    }, [bpm, spo2Val, nibp.sys]);

    return (
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-8 h-full overflow-y-auto no-scrollbar pb-32 bg-slate-50">
            <div className="flex justify-between items-center px-1">
                <div>
                   <span className="text-[8px] font-black text-indigo-600/60 uppercase tracking-[0.2em] block">Simulación Avanzada</span>
                   <h2 className="text-xl font-black text-slate-800 tracking-tight uppercase leading-none italic">BioMonitor <span className="text-indigo-600">X-900</span></h2>
                </div>
                {isAlarmActive ? (
                    <motion.div 
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 0.5 }}
                        className="bg-rose-500 text-white px-3 py-1 rounded-xl text-[8px] font-black uppercase flex items-center gap-1.5 shadow-lg shadow-rose-200 scale-90 origin-right"
                    >
                        <Bell size={10} fill="white" /> Alarma
                    </motion.div>
                ) : (
                    <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-xl text-[8px] font-black uppercase flex items-center gap-1.5 border border-emerald-100 shadow-sm scale-90 origin-right">
                        <ShieldCheck size={10} /> Ok
                    </div>
                )}
            </div>

            {/* Multiparameter Display - Responsive Engineering Look */}
            <div className={`rounded-[2.5rem] p-4 sm:p-10 shadow-[0_20px_50px_rgba(2,6,23,0.3)] border-b-[10px] border-2 sm:border-b-[20px] sm:border-4 min-h-[450px] sm:min-h-[650px] overflow-hidden relative flex flex-col gap-4 sm:gap-6 transition-colors duration-500 ${survivalMode ? 'bg-rose-950 border-rose-900' : 'bg-[#020617] border-slate-950'}`}>
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                
                {survivalMode && (
                    <div className="absolute inset-0 pointer-events-none z-50 flex flex-col items-center justify-center bg-rose-500/5 backdrop-blur-[1px]">
                         {isStabilized ? (
                             <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="bg-emerald-500 p-8 rounded-[3rem] text-white flex flex-col items-center shadow-2xl border-4 border-white"
                             >
                                <Trophy size={64} className="mb-4" />
                                <h3 className="text-2xl font-black italic uppercase italic">SISTEMA ESTABLE</h3>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mt-2">BONIFICACIÓN OBTENIDA</p>
                             </motion.div>
                         ) : (
                             <>
                                <motion.div 
                                    animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                    className="bg-rose-500 px-8 py-3 rounded-2xl shadow-3xl text-white font-black text-xs uppercase tracking-[0.5em] mb-4"
                                >
                                    FALLO_CRÍTICO_SISTEMA
                                </motion.div>
                                <div className="text-[100px] font-black text-white/40 tabular-nums tracking-tighter leading-none mb-10">
                                    {timeLeft}s
                                </div>
                                <div className="flex flex-col items-center gap-4 w-64">
                                    <div className="flex justify-between w-full px-2">
                                        <span className="text-[10px] font-black text-rose-300 uppercase tracking-widest">OBJETIVO: {targetBpm} BPM</span>
                                        <span className="text-[10px] font-black text-rose-300 uppercase tracking-widest">ERROR: ±8</span>
                                    </div>
                                    <div className="w-full h-3 bg-white/10 rounded-full border border-white/10 overflow-hidden p-0.5">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${stabilizationProgress}%` }}
                                            className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_#10b981]"
                                        />
                                    </div>
                                    <p className="text-[8px] font-black text-rose-400 uppercase tracking-widest italic">Mantén la frecuencia estable para reestablecer el monitor</p>
                                </div>
                             </>
                         )}
                    </div>
                )}
                {/* Standard Parameters Label (Requested) */}
                <div className="absolute top-4 right-10 z-20">
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-[0.4em]">Parámetros Estándar (5)</span>
                </div>

                <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
                    {/* Waves Column */}
                    <div className="flex-[3] flex flex-col gap-6 min-h-[400px]">
                        {/* Channel 1: ECG */}
                        <div className="flex-1 relative bg-slate-900/40 rounded-[2.5rem] border border-white/5 p-4 shadow-inner overflow-hidden">
                            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
                                <span className="text-[9px] font-black text-emerald-400/80 uppercase tracking-tighter italic">ECG (Electrocardiograma)</span>
                            </div>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <Line type="monotone" dataKey="ecg" stroke="#10B981" strokeWidth={3} dot={false} isAnimationActive={false} filter="drop-shadow(0 0 8px rgba(16,185,129,0.4))" />
                                    <YAxis domain={[-1.5, 2]} hide />
                                    <XAxis hide />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Channel 2: SpO2 */}
                        <div className="flex-1 relative bg-slate-900/40 rounded-[2.5rem] border border-white/5 p-4 shadow-inner overflow-hidden">
                            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
                                <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_#22d3ee]" />
                                <span className="text-[9px] font-black text-cyan-400/80 uppercase tracking-tighter italic">SpO2 (Saturación de Oxígeno)</span>
                            </div>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <Line type="monotone" dataKey="spo2" stroke="#22d3ee" strokeWidth={3} dot={false} isAnimationActive={false} filter="drop-shadow(0 0 8px rgba(34,211,238,0.4))" />
                                    <YAxis domain={[0, 1.5]} hide />
                                    <XAxis hide />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Channel 3: Respiratory */}
                        <div className="flex-1 relative bg-slate-900/40 rounded-[2.5rem] border border-white/5 p-4 shadow-inner overflow-hidden">
                            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
                                <span className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_8px_#fbbf24]" />
                                <span className="text-[9px] font-black text-yellow-400/80 uppercase tracking-tighter italic">RESP (Frecuencia Respiratoria)</span>
                            </div>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <Line type="monotone" dataKey="resp" stroke="#fbbf24" strokeWidth={3} dot={false} isAnimationActive={false} filter="drop-shadow(0 0 8px rgba(251,191,36,0.4))" />
                                    <YAxis domain={[0, 1.2]} hide />
                                    <XAxis hide />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Digits Column */}
                    <div className="flex-1 grid grid-cols-2 lg:flex lg:flex-col gap-3 justify-between">
                        {/* ECG Box */}
                        <div className={`p-4 rounded-3xl border-2 flex flex-col items-center justify-center transition-all ${getAlarmStatus(bpm, 50, 150) !== 'NORMAL' ? 'bg-red-500/10 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse' : 'bg-slate-900/60 border-emerald-500/20'}`}>
                            <div className="flex items-center gap-1 mb-1">
                                <Activity size={12} className="text-emerald-400 opacity-60" />
                                <span className="text-[7px] font-black text-emerald-400/60 uppercase">FC (BPM)</span>
                            </div>
                            <span className="text-5xl font-black text-emerald-400 tabular-nums leading-none tracking-tighter">{Math.round(bpm)}</span>
                        </div>

                        {/* SpO2 Box */}
                        <div className={`p-4 rounded-3xl border-2 flex flex-col items-center justify-center transition-all ${getAlarmStatus(spo2Val, 90, 100) !== 'NORMAL' ? 'bg-red-500/10 border-red-500 animate-pulse' : 'bg-slate-900/60 border-cyan-500/20'}`}>
                            <div className="flex items-center gap-1 mb-1">
                                <Droplet size={12} className="text-cyan-400 opacity-60" />
                                <span className="text-[7px] font-black text-cyan-400/60 uppercase">SpO2 (%)</span>
                            </div>
                            <span className="text-4xl font-black text-cyan-400 tabular-nums leading-none tracking-tighter">{Math.round(spo2Val)}</span>
                        </div>

                        {/* RESP Box */}
                        <div className={`p-4 rounded-3xl border-2 flex flex-col items-center justify-center transition-all ${getAlarmStatus(respRate, 10, 30) !== 'NORMAL' ? 'bg-red-500/10 border-red-500 animate-pulse' : 'bg-slate-900/60 border-yellow-500/20'}`}>
                            <div className="flex items-center gap-1 mb-1">
                                <Wind size={12} className="text-yellow-400 opacity-60" />
                                <span className="text-[7px] font-black text-yellow-400/60 uppercase">RR (RPM)</span>
                            </div>
                            <span className="text-4xl font-black text-yellow-400 tabular-nums leading-none tracking-tighter">{Math.round(respRate)}</span>
                        </div>

                        {/* NIBP Box */}
                        <div className={`p-4 rounded-3xl border-2 flex flex-col items-center justify-center transition-all ${getAlarmStatus(nibp.sys, 90, 180) !== 'NORMAL' ? 'bg-red-500/10 border-red-500 animate-pulse' : 'bg-slate-900/60 border-indigo-500/20'}`}>
                            <span className="text-[7px] font-black text-indigo-400/60 uppercase mb-1">NIBP (mmHg)</span>
                            <span className="text-3xl font-black text-indigo-400 tabular-nums leading-none">{Math.round(nibp.sys)}/{Math.round(nibp.dia)}</span>
                        </div>

                        {/* TEMP Box */}
                        <div className="p-4 bg-rose-500/10 border-2 border-rose-500/20 rounded-3xl flex flex-col items-center justify-center">
                            <span className="text-[7px] font-black text-rose-400/60 uppercase mb-1">TEMP (°C)</span>
                            <span className="text-3xl font-black text-rose-400 tabular-nums leading-none">{temp.toFixed(1)}</span>
                        </div>
                    </div>
                </div>

                {/* Monitor Footer - Industrial Tech Look */}
                <div className="flex justify-between items-center text-[8px] font-black text-slate-500 uppercase tracking-[0.2em] border-t border-white/5 pt-6">
                    <div className="flex gap-8">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            ADULT MODE
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                            SENS: AUTO
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                            SIGNAL STRENGTH: <div className="flex gap-0.5">
                                {[1, 1, 1, 1, 1].map((v, i) => <div key={i} className={`w-1 h-2 rounded-sm ${i < 4 ? 'bg-emerald-500' : 'bg-slate-800'}`} />)}
                            </div>
                        </div>
                    </div>
                    <div>{new Date().toLocaleTimeString()}</div>
                </div>
            </div>

            {/* Control Dashboard - Organized by Functional Areas */}
            <div className="space-y-10">
                {/* Advanced Scenarios Area */}
                <section className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase text-duo-text-light tracking-[0.2em] px-2 flex items-center gap-2">
                        <Target size={14} /> Escenarios de Entrenamiento
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { key: 'NORMAL', label: 'Basal / Estable', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
                            { key: 'TAQUICARDIA', label: 'Taquicardia', color: 'bg-amber-50 text-amber-600 border-amber-200' },
                            { key: 'BRADICARDIA', label: 'Bradicardia', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
                            { key: 'SHOCK', label: 'Shock Hipovol.', color: 'bg-rose-50 text-rose-600 border-rose-200' },
                            { key: 'FALLO_RESP', label: 'Fallo Clínico', color: 'bg-slate-50 text-slate-600 border-slate-200' },
                            { key: 'ARRITMIA', label: 'Arritmia SV', color: 'bg-purple-50 text-purple-600 border-purple-200' },
                        ].map(p => (
                            <motion.button 
                                whileHover={{ y: -4, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                key={p.key} 
                                onClick={() => handlePreset(p.key)}
                                className={`py-4 px-3 rounded-2xl text-[10px] font-black transition-all border-2 border-b-6 shadow-sm active:border-b-0 active:translate-y-1 ${p.color} ${rhythm === p.key ? 'ring-2 ring-duo-purple ring-offset-2' : ''}`}
                            >
                                {p.label}
                            </motion.button>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Vital Parameters Control */}
                    <div className="bg-white p-8 rounded-[3.5rem] border-b-[10px] border-2 border-duo-gray shadow-xl space-y-10">
                        <h4 className="text-[10px] font-black uppercase text-duo-text tracking-[0.2em] border-b border-slate-100 pb-4">Parámetros Vitales</h4>
                        <div className="space-y-8">
                            {[
                                { label: 'FC (LPM)', val: bpm, unit: '', min: 30, max: 200, setter: setBpm, icon: Activity, color: 'text-emerald-500' },
                                { label: 'FR (RPM)', val: respRate, unit: '', min: 8, max: 60, setter: setRespRate, icon: Wind, color: 'text-yellow-500' },
                                { label: 'SpO2 (%)', val: spo2Val, unit: '', min: 60, max: 100, setter: setSpo2Val, icon: Droplet, color: 'text-cyan-500' },
                                { label: 'TEMP (°C)', val: temp, unit: '', min: 34, max: 42, setter: setTemp, step: 0.1, icon: Thermometer, color: 'text-rose-500' },
                            ].map(ctrl => (
                                <div key={ctrl.label} className="space-y-4">
                                    <div className="flex justify-between items-center px-1">
                                        <div className="flex items-center gap-2">
                                            <ctrl.icon size={16} className={ctrl.color} />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-duo-text">{ctrl.label}</span>
                                        </div>
                                        <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-xl">
                                            {typeof ctrl.val === 'number' && ctrl.label !== 'TEMP (°C)' ? Math.round(ctrl.val) : ctrl.val.toFixed(1)}{ctrl.unit}
                                        </span>
                                    </div>
                                    <div className="relative flex items-center">
                                        <input 
                                            type="range" min={ctrl.min} max={ctrl.max} step={ctrl.step || 1}
                                            value={ctrl.val} onChange={(e) => ctrl.setter(Number(e.target.value))}
                                            className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-indigo-500 bg-slate-100"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Hardware Control Module */}
                        <div className="bg-white border-slate-100 border-b-[10px] border-2 p-8 rounded-[3.5rem] shadow-xl text-slate-800 space-y-8">
                            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] border-b border-slate-100 pb-4">Hardware & Signal Context</h4>
                            
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                        <span>Presión NIBP (Manual)</span>
                                        <Stethoscope size={14} className="text-indigo-600" />
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="flex-1 space-y-2">
                                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest text-center block">Sistólica</span>
                                            <input 
                                                type="number" value={Math.round(nibp.sys)} onChange={e => setNibp({...nibp, sys: Number(e.target.value)})}
                                                className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl py-3 text-center font-black text-indigo-600 focus:border-indigo-400 outline-none transition-colors"
                                            />
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest text-center block">Diastólica</span>
                                            <input 
                                                type="number" value={Math.round(nibp.dia)} onChange={e => setNibp({...nibp, dia: Number(e.target.value)})}
                                                className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl py-3 text-center font-black text-indigo-600 focus:border-indigo-400 outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Signal Gain (Amplitud)</span>
                                    <div className="flex gap-2">
                                        {[0.5, 1, 2, 5].map(v => (
                                            <button 
                                                key={v} onClick={() => setGain(v)}
                                                className={`flex-1 py-3 rounded-2xl text-xs font-black transition-all border-b-4 ${gain === v ? 'bg-indigo-600 text-white border-indigo-900' : 'bg-slate-100 text-slate-600 border-slate-200'}`}
                                            >
                                                x{v}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button 
                                    onClick={() => setIsFrozen(!isFrozen)}
                                    className={`flex-1 py-5 rounded-[2rem] text-[10px] font-black flex items-center justify-center gap-2 border-b-6 shadow-xl transition-all ${isFrozen ? 'bg-amber-500 text-white border-amber-700' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
                                >
                                    <Zap size={16} fill={isFrozen ? 'white' : 'none'} /> {isFrozen ? 'RESUME' : 'FREEZE'}
                                </button>
                                <button 
                                    onClick={() => setNoise(noise > 0.1 ? 0.02 : 0.5)}
                                    className={`flex-1 py-5 rounded-[2rem] text-[10px] font-black flex items-center justify-center gap-2 border-b-6 shadow-xl transition-all ${noise > 0.1 ? 'bg-rose-500 text-white border-rose-700' : 'bg-slate-100 text-slate-600 border-slate-200'}`}
                                >
                                    <Activity size={16} /> {noise > 0.1 ? 'CLEAN' : 'NOISE'}
                                </button>
                            </div>
                        </div>

                        <button 
                            onClick={() => {
                                setBpm(72); setRespRate(16); setSpo2Val(98); setTemp(36.8);
                                setNibp({ sys: 120, dia: 80 }); setNoise(0.02); setGain(1); setRhythm('NORMAL');
                            }}
                            className="w-full py-6 bg-white text-slate-800 rounded-[2.5rem] border-b-[8px] border-slate-200 border-2 font-black text-xs uppercase tracking-widest active:translate-y-2 transition-all flex items-center justify-center gap-3 shadow-xl"
                        >
                            <RotateCcw size={20} className="text-indigo-600" /> Reestablecer Parámetros Clínicos
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- View: Equipment Library & Manuals ---

const EquipmentLibraryView = () => {
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState<any>(null);
    const [activeCategory, setActiveCategory] = useState('Todos');

    const categories = ['Todos', ...new Set(EQUIPMENT_DATABASE.map(e => e.category))];

    const filtered = EQUIPMENT_DATABASE.filter((e: any) => {
        const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase()) || 
                             e.brand.toLowerCase().includes(search.toLowerCase()) ||
                             e.category.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = activeCategory === 'Todos' || e.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="p-6 space-y-8 animate-in fade-in duration-500 pb-32 h-full overflow-y-auto no-scrollbar bg-slate-50 relative">
            <div className="space-y-6 relative z-10">
                <div className="flex justify-between items-end px-2">
                    <div>
                        <span className="text-[10px] font-black text-indigo-600/60 uppercase tracking-[0.4em] block mb-1">Centro de Documentación</span>
                        <h2 className="text-4xl font-black text-slate-800 tracking-tight uppercase italic leading-none">Manuales <span className="text-indigo-600">Pro</span></h2>
                    </div>
                </div>
                
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 px-1">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest whitespace-nowrap border-2 transition-all shadow-md active:translate-y-1 ${
                                activeCategory === cat 
                                    ? 'bg-slate-900 border-black text-white' 
                                    : 'bg-white border-slate-100 text-slate-400 hover:border-indigo-200'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="relative group px-1">
                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                        <Microscope size={18} className="text-indigo-600" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="ID de Equipo o Modelo..." 
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full bg-white border-2 border-slate-100 border-b-8 rounded-[2.5rem] py-6 pl-14 pr-8 text-xs font-black uppercase tracking-widest outline-none focus:border-indigo-600 shadow-2xl transition-all placeholder:text-slate-300"
                    />
                </div>
            </div>

            <div className="space-y-6 px-1">
                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {filtered.map((eq: any, idx) => (
                            <motion.div 
                                key={eq.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => setSelected(eq)}
                                className="bg-white p-8 rounded-[3rem] border-b-[12px] border-2 border-slate-100 duo-card-shadow flex justify-between items-center cursor-pointer group hover:border-indigo-200 active:translate-y-2 active:border-b-0 transition-all relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full translate-x-12 -translate-y-12 opacity-0 group-hover:opacity-100 transition-opacity" />
                                
                                <div className="flex-1 pr-4 relative z-10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-[8px] bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-lg font-black text-indigo-600 uppercase tracking-[0.2em]">{eq.category}</span>
                                        <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest group-hover:text-indigo-400 transition-colors">Doc: #{202400 + idx}</span>
                                    </div>
                                    <h3 className="font-black text-2xl text-slate-800 leading-[1.1] uppercase tracking-tighter mb-1">{eq.title}</h3>
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{eq.brand}</p>
                                    </div>
                                </div>
                                <div className="w-16 h-16 bg-slate-900 rounded-[2rem] flex items-center justify-center text-indigo-400 group-hover:rotate-12 group-hover:scale-110 transition-all shadow-xl group-hover:bg-indigo-600 group-hover:text-white">
                                    <BookOpen size={28} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-16 rounded-[3rem] text-center border-2 border-dashed border-slate-200">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                            <Sparkles size={40} />
                        </div>
                        <h4 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-2">Sin Resultados</h4>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Prueba con otros términos de búsqueda técnica.</p>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {selected && (
                    <motion.div 
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-slate-50 z-[400] flex flex-col overflow-y-auto"
                    >
                        <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-8 py-6 border-b border-slate-200 flex justify-between items-center">
                            <button onClick={() => setSelected(null)} className="p-3 bg-slate-100 rounded-2xl text-slate-600 hover:bg-slate-200 transition-all active:scale-90">
                                <ArrowLeft size={24} />
                            </button>
                            <div className="text-center">
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600">BioTech Archives</h4>
                                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Protocolo: P-8822</span>
                            </div>
                            <button className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-500/30">
                                <Rocket size={20} />
                            </button>
                        </div>

                        <div className="p-8 space-y-12 max-w-sm mx-auto w-full pb-32">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl inline-block mb-6">
                                    {selected.category}
                                </span>
                                <h3 className="text-5xl font-black text-slate-900 mb-3 leading-[0.9] uppercase tracking-tighter italic">{selected.title}</h3>
                                <div className="flex items-center gap-3 border-t border-slate-200 pt-4">
                                    <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-indigo-400 font-black text-[10px]">BM</div>
                                    <p className="text-indigo-600 font-black text-sm uppercase tracking-widest">{selected.brand}</p>
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-2xl relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full translate-x-12 -translate-y-12" />
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                    <Microscope size={14} className="text-indigo-400" /> Descripción Técnica
                                </h4>
                                <p className="text-slate-600 font-medium leading-relaxed italic relative z-10">
                                    {selected.longDescription || selected.description}
                                </p>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-slate-950 p-10 rounded-[4rem] text-white shadow-[0_40px_80px_rgba(2,6,23,0.3)] border-b-[16px] border-black"
                            >
                                <h4 className="font-black text-[10px] mb-8 uppercase tracking-[0.4em] text-indigo-400 flex items-center gap-3">
                                    <Settings size={16} /> Data Telemetría
                                </h4>
                                <div className="space-y-6">
                                    {Object.entries(selected.specs).map(([k, v]: any) => (
                                        <div key={k} className="flex flex-col border-b border-white/5 pb-4 group">
                                            <span className="font-black text-[8px] text-white/30 uppercase tracking-[0.2em] mb-1 group-hover:text-indigo-400 transition-colors">{k}</span>
                                            <span className="font-bold text-lg text-white group-hover:translate-x-1 transition-transform inline-block">{v}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {selected.maintenance && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="space-y-6"
                                >
                                    <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-400 flex items-center gap-2 px-2">
                                        <ShieldCheck size={16} className="text-emerald-500" /> Protocolos de Mantenimiento
                                    </h4>
                                    <div className="space-y-4">
                                        {selected.maintenance.map((m: string, i: number) => (
                                            <div key={i} className="flex gap-6 items-start p-6 bg-white border border-slate-200 rounded-[2.5rem] shadow-sm hover:border-emerald-200 transition-colors group">
                                                <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 text-xs font-black flex-shrink-0 group-hover:scale-110 transition-transform">
                                                    {i + 1}
                                                </div>
                                                <p className="text-xs font-bold text-slate-600 leading-relaxed uppercase tracking-tight">{m}</p>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full bg-slate-900 text-white py-8 rounded-[3rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl border-b-[12px] border-black transition-all flex items-center justify-center gap-3"
                            >
                                <Rocket size={20} className="animate-bounce" /> Descargar Manual PDF
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// --- View: Interactive Laboratory ---

const ElectronicsLabView = () => {
    const [comp, setComp] = useState<{name: string, icon: any, color: string, id: string}[]>([]);
    const [testValue, setTestValue] = useState(0);
    const [voltage, setVoltage] = useState(5);
    const [isRunning, setIsRunning] = useState(false);

    const addPart = (name: string, icon: any, color: string) => {
        if (comp.length < 12) {
            setComp([...comp, { name, icon, color, id: Math.random().toString(36).substr(2, 9) }]);
            if (isRunning) setTestValue(prev => prev + Math.floor(Math.random() * 80));
        }
    };

    const removePart = (id: string) => {
        setComp(comp.filter(c => c.id !== id));
        if (comp.length <= 1) setTestValue(0);
    };

    const togglePower = () => {
        setIsRunning(!isRunning);
        if (!isRunning) {
            setTestValue(comp.length * 15 + Math.random() * 50);
        } else {
            setTestValue(0);
        }
    };

    const tools = [
        { name: 'Resistor', icon: Binary, color: 'bg-amber-500', type: 'Pasivo' },
        { name: 'Capacitor', icon: Circle, color: 'bg-blue-500', type: 'Pasivo' },
        { name: 'Amp Op', icon: Triangle, color: 'bg-indigo-500', type: 'Activo' },
        { name: 'Diodo LED', icon: Zap, color: 'bg-rose-500', type: 'Opto' },
        { name: 'Micro-CPU', icon: Cpu, color: 'bg-slate-700', type: 'Lógica' },
        { name: 'Electrodos', icon: Activity, color: 'bg-emerald-500', type: 'Sensor' },
    ];

    return (
        <div className="p-4 sm:p-6 space-y-8 animate-in fade-in duration-500 pb-32 bg-slate-50 h-full overflow-y-auto no-scrollbar">
            <div className="flex justify-between items-end px-2">
                <div>
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] block mb-2">Simulación de Hardware Médico</span>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase leading-none italic">Bio<span className="text-indigo-600">Bench</span> v3</h2>
                </div>
                <div className="bg-white p-3 rounded-2xl border-2 border-slate-100 shadow-xl">
                    <FlaskConical className="text-indigo-600" size={24} />
                </div>
            </div>

            {/* Workbench Section - Tactical Breadboard */}
            <div className="relative group">
                <div className="bg-slate-900 aspect-square rounded-[4rem] border-b-[24px] border-slate-950 border-4 shadow-[0_50px_100px_rgba(15,23,42,0.3)] relative overflow-hidden flex items-center justify-center p-8">
                    {/* Grid Background */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                    <div className="absolute inset-x-0 top-1/2 h-1 bg-indigo-500/10 blur-xl" />
                    <div className="absolute inset-y-0 left-1/2 w-1 bg-indigo-500/10 blur-xl" />
                    
                    {/* Component Plane */}
                    <div className="relative z-10 w-full h-full bg-slate-800/50 rounded-[3rem] border border-white/5 backdrop-blur-sm p-6 sm:p-10 grid grid-cols-4 grid-rows-3 gap-4">
                        <AnimatePresence>
                            {comp.map((c, i) => (
                                <motion.div 
                                    initial={{ scale: 0, rotate: -45, opacity: 0 }} 
                                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    key={c.id} 
                                    className="relative flex flex-col items-center justify-center p-1 group cursor-pointer"
                                    onClick={() => removePart(c.id)}
                                >
                                    <div className={`${c.color} w-full aspect-square rounded-2xl flex items-center justify-center text-white shadow-2xl border-b-4 border-black/30 group-hover:scale-110 group-hover:-rotate-6 transition-all`}>
                                        <c.icon size={20} strokeWidth={2.5} />
                                    </div>
                                    <span className="text-[6px] font-black text-slate-500 uppercase tracking-tighter mt-1 text-center leading-none opacity-0 group-hover:opacity-100 transition-opacity">{c.name}</span>
                                    
                                    {/* Visual Connections */}
                                    {isRunning && (
                                        <motion.div 
                                            animate={{ opacity: [0.2, 0.6, 0.2] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className="absolute -z-10 w-full h-1 bg-emerald-400/20 blur-sm rounded-full" 
                                        />
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {comp.length === 0 && (
                            <div className="col-span-4 row-span-3 flex flex-col items-center justify-center text-slate-600 gap-6">
                                <motion.div 
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ repeat: Infinity, duration: 4 }}
                                    className="p-10 bg-slate-800 rounded-full border-2 border-slate-700/50 shadow-inner"
                                >
                                    <Cpu size={56} strokeWidth={1} className="opacity-20" />
                                </motion.div>
                                <div className="text-center">
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Mesa de Prototipado Vacía</p>
                                    <p className="text-[8px] font-bold text-indigo-400/40 uppercase tracking-[0.2em] mt-2">Añade componentes para iniciar el análisis</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Integrated HUD */}
                    <div className="absolute top-2 left-2 z-20 flex flex-col gap-1.5">
                        <div className={`px-2 py-1 rounded-lg backdrop-blur-xl border flex items-center gap-2 transition-all ${isRunning ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-800/80 border-slate-700'}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`} />
                            <span className={`text-[6px] font-black uppercase tracking-widest ${isRunning ? 'text-emerald-400' : 'text-slate-500'}`}>PWR: {isRunning ? 'ON' : 'OFF'}</span>
                        </div>
                    </div>

                    <div className="absolute top-2 right-2 z-20">
                        <div className="bg-slate-900/90 backdrop-blur-xl px-2.5 py-1 rounded-xl border border-white/5 shadow-xl flex items-baseline gap-1.5">
                            <span className="text-[6px] font-black text-indigo-400 opacity-60 uppercase">V_Out</span>
                            <span className="text-lg font-mono font-black text-indigo-400 tracking-tighter">{(testValue * (voltage/5)).toFixed(2)}<span className="text-[8px] ml-0.5 opacity-50">V</span></span>
                        </div>
                    </div>

                    {/* Analog Controls */}
                    <div className="absolute bottom-2 left-2 flex gap-2">
                        <div className="flex gap-1 p-0.5 bg-slate-950/50 rounded-xl border border-white/5 backdrop-blur-md">
                            {[3.3, 5, 9, 12].map(v => (
                                <button 
                                    key={v}
                                    onClick={() => setVoltage(v)}
                                    className={`w-7 h-6 rounded-md text-[6px] font-black transition-all ${voltage === v ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800 text-slate-500'}`}
                                >
                                    {v}V
                                </button>
                            ))}
                        </div>
                    </div>

                    <motion.button 
                        whileTap={{ scale: 0.9 }}
                        onClick={togglePower}
                        className={`absolute bottom-2 right-2 w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-xl border-4 ${isRunning ? 'bg-emerald-500 border-emerald-400 rotate-180' : 'bg-rose-500 border-rose-400 hover:bg-rose-400'}`}
                    >
                        <Power size={22} className="text-white" />
                    </motion.button>
                </div>
            </div>

            {/* Component Selector - Professional Layout */}
            <div className="space-y-6">
                <div className="flex justify-between items-center px-2">
                    <div>
                        <h4 className="font-black text-xs uppercase text-slate-800 tracking-[0.3em]">Cofre de Componentes</h4>
                        <div className="h-1 w-12 bg-indigo-600 rounded-full mt-1" />
                    </div>
                    <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-widest">{comp.length}/12 Slots</span>
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                    {tools.map(tool => (
                        <motion.button 
                            whileHover={{ y: -6, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            key={tool.name}
                            onClick={() => addPart(tool.name, tool.icon, tool.color)}
                            className="bg-white p-6 rounded-[3rem] border-2 border-b-[10px] border-slate-100 shadow-xl flex items-center gap-4 transition-all group active:translate-y-2 active:border-b-2"
                        >
                            <div className={`${tool.color} w-12 h-12 rounded-[1.2rem] flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform`}>
                                <tool.icon size={24} strokeWidth={2.5} />
                            </div>
                            <div className="text-left">
                                <span className="text-[11px] font-black text-slate-800 uppercase tracking-tight block leading-none mb-1">{tool.name}</span>
                                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{tool.type}</span>
                            </div>
                        </motion.button>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button 
                        onClick={() => {setComp([]); setTestValue(0); setIsRunning(false);}} 
                        className="flex-1 py-6 bg-slate-900 text-white rounded-[2.5rem] border-b-8 border-slate-950 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 active:translate-y-2 active:border-b-0 transition-all shadow-2xl"
                    >
                        <Trash2 size={18} /> Deep Reset Bench
                    </button>
                    <button 
                        className="flex-1 py-6 bg-white text-indigo-600 rounded-[2.5rem] border-2 border-b-8 border-slate-100 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 active:translate-y-2 active:border-b-0 transition-all shadow-xl"
                    >
                        <Settings2 size={18} /> Calibración Fine
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- View: Specialty Academy ---

const SpecialtyLabView = ({ onStartLevel }: { onStartLevel: (level: any, subjectId: string, totalLevels: number) => void }) => {
    const [selectedSubject, setSelectedSubject] = useState<any>(null);

    const icons: Record<string, any> = {
        Cpu, Heart, Activity, ShieldCheck, Zap
    };

    return (
        <div className="p-6 space-y-8 animate-in fade-in duration-500 pb-32 bg-slate-50 h-full overflow-y-auto no-scrollbar">
            <AnimatePresence mode="wait">
                {!selectedSubject ? (
                    <motion.div 
                        key="selection"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div>
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] block mb-2">Entrenamiento Libre</span>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase leading-none italic">Lab de <span className="text-indigo-600">Especialidad</span></h2>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-[9px] mt-4">Elige una rama técnica para perfeccionar tus conocimientos sin restricciones de nivel.</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {SUBJECTS.map((subject) => {
                                const Icon = icons[subject.icon] || BookOpen;
                                return (
                                    <motion.button
                                        key={subject.id}
                                        whileHover={{ x: 6 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => {
                                            setSelectedSubject(subject);
                                            soundService.play('click');
                                        }}
                                        className="bg-white p-6 rounded-[2.5rem] border-2 border-b-[8px] border-slate-100 shadow-xl flex items-center gap-6 group text-left"
                                    >
                                        <div className={`${subject.color} w-16 h-16 rounded-3xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform`}>
                                            <Icon size={32} strokeWidth={2.5} />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-xl font-black text-slate-800 uppercase tracking-tighter leading-none mb-1">{subject.title}</h4>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-tight">{subject.description}</p>
                                        </div>
                                        <ChevronRight size={24} className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                                    </motion.button>
                                );
                            })}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="subject-detail"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <button 
                            onClick={() => setSelectedSubject(null)}
                            className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors group"
                        >
                            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Volver a Especialidades</span>
                        </button>

                        <div className={`p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden ${selectedSubject.color}`}>
                            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-12 -translate-y-12 blur-3xl" />
                            <div className="relative z-10">
                                <h3 className="text-4xl font-black uppercase tracking-tighter italic leading-none mb-2">{selectedSubject.title}</h3>
                                <p className="text-white/80 font-bold uppercase tracking-widest text-[9px]">{selectedSubject.description}</p>
                                
                                <div className="mt-8 flex gap-3">
                                    <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl flex items-center gap-2">
                                        <TargetIcon size={14} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">{selectedSubject.levels.length} Módulos</span>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl flex items-center gap-2">
                                        <Zap size={14} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Entrenamiento Pro</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] px-2 italic">Contenido Modular</h4>
                            <div className="space-y-3">
                                {selectedSubject.levels.map((level: any, i: number) => (
                                    <motion.button 
                                        key={level.id}
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => onStartLevel(level, selectedSubject.id, selectedSubject.levels.length)}
                                        className="w-full bg-white p-5 rounded-[2rem] border-2 border-slate-100 shadow-lg flex items-center justify-between group"
                                    >
                                        <div className="flex items-center gap-4 text-left">
                                            <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 font-black text-[10px] group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                                {i + 1}
                                            </div>
                                            <div>
                                                <h5 className="font-black text-xs text-slate-800 uppercase tracking-tight">{level.title}</h5>
                                                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{level.xp} XP • {level.questions.length} Preguntas</p>
                                            </div>
                                        </div>
                                        <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Play size={16} fill="currentColor" />
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// --- Main App Component ---

function BioMedixApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedLevel, setSelectedLevel] = useState<any>(null);
  const [levelContext, setLevelContext] = useState<{ subjectId: string, totalLevels: number } | null>(null);
  const [selectedFault, setSelectedFault] = useState<any>(null);
  const [showNoLives, setShowNoLives] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMissions, setShowMissions] = useState(false);
  const [isSurvivalMode, setIsSurvivalMode] = useState(false);
  
  const { addXp, progress, useLife } = useProgress();

  // Watch for level up to play sound
  const prevLevelRef = useRef(progress.level);
  useEffect(() => {
    if (progress.level > prevLevelRef.current) {
        soundService.play('levelup');
        prevLevelRef.current = progress.level;
    }
  }, [progress.level]);

  const handleStartLevel = (level: any, subjectId: string, totalLevels: number) => {
    if (progress.lives > 0) {
        soundService.play('click');
        setSelectedLevel(level);
        setLevelContext({ subjectId, totalLevels });
    } else {
        soundService.play('error');
        setShowNoLives(true);
    }
  };

  const onStartSurvival = () => {
    if (progress.lives > 0) {
        soundService.play('click');
        setIsSurvivalMode(true);
        setActiveTab('sim');
    } else {
        soundService.play('error');
        setShowNoLives(true);
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-duo-lavender font-sans text-duo-text selection:bg-indigo-500/30 overflow-hidden relative">
      
      <Header 
        onProfileClick={() => setShowProfile(true)} 
        onMissionsClick={() => setShowMissions(true)}
      />
      
      <main className="flex-1 relative z-10 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="h-full overflow-y-auto no-scrollbar"
          >
            {activeTab === 'home' && <DashboardView 
              onStartModule={(id) => {
                setIsSurvivalMode(false);
                if (id === 'sim') setActiveTab('sim');
                else if (id === 'lab') setActiveTab('lab');
                else if (id === 'lib' || id === 'library') setActiveTab('lib');
                else if (id === 'academy') setActiveTab('academy');
                else setActiveTab('learn');
                soundService.play('click');
              }} 
              onStartFault={setSelectedFault} 
              onStartSurvival={onStartSurvival}
            />}
            {activeTab === 'learn' && <LearnPathView onStartLevel={handleStartLevel} onAcademyClick={() => setActiveTab('academy')} />}
            {activeTab === 'shop' && <div className="p-6 h-full overflow-y-auto no-scrollbar"><ShopView /></div>}
            {activeTab === 'rank' && <div className="p-6 h-full overflow-y-auto no-scrollbar"><LeaderboardView /></div>}
            {activeTab === 'sim' && (
                <SignalSimulatorView 
                    survivalMode={isSurvivalMode} 
                    onSurvivalEnd={(success) => {
                        if (success) {
                            addXp(500);
                            soundService.play('success');
                        } else {
                            useLife();
                            soundService.play('error');
                        }
                        setIsSurvivalMode(false);
                        setActiveTab('home');
                    }} 
                />
            )}
            {activeTab === 'lab' && <ElectronicsLabView />}
            {activeTab === 'lib' && <EquipmentLibraryView />}
            {activeTab === 'academy' && <SpecialtyLabView onStartLevel={handleStartLevel} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Overlays / Modals */}
      <AnimatePresence>
        {showProfile && (
            <ProfileView onClose={() => setShowProfile(false)} />
        )}
        {showMissions && (
            <motion.div 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 100 }}
                className="fixed inset-0 z-[1000] bg-white/98 backdrop-blur-xl p-6 overflow-y-auto no-scrollbar"
            >
                <div className="max-w-md mx-auto">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500">Panel de Operaciones</h3>
                        <button onClick={() => setShowMissions(false)} className="bg-slate-100 p-3 rounded-2xl text-slate-800 hover:bg-slate-200 shadow-sm border border-slate-200">
                            <X size={20} />
                        </button>
                    </div>
                    <DailyMissionsView />
                </div>
            </motion.div>
        )}
        {showNoLives && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-indigo-900/40 backdrop-blur-md z-[2000] flex items-center justify-center p-6"
            >
                <motion.div 
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    key="no-lives-modal"
                    className="bg-white rounded-[3rem] p-10 w-full max-w-sm text-center shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-2 bg-rose-500" />
                    <div className="w-20 h-20 bg-rose-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-rose-500 shadow-inner">
                        <Heart size={40} strokeWidth={3} className="animate-pulse" />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 mb-3 italic uppercase tracking-tighter leading-none">Energía <span className="text-rose-500">Crítica</span></h2>
                    <p className="text-slate-500 font-bold mb-10 uppercase tracking-widest text-[10px] leading-relaxed">Necesitas vidas para continuar la misión. <br/>Recupéralas en la tienda o espera 2 minutos.</p>
                    <button 
                        onClick={() => {
                            setShowNoLives(false);
                            setActiveTab('shop');
                            soundService.play('click');
                        }}
                        className="w-full bg-indigo-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-500/20 hover:bg-indigo-400 active:translate-y-1 transition-all border-b-6 border-indigo-700"
                    >
                        Ir a la Tienda
                    </button>
                    <button 
                        onClick={() => setShowNoLives(false)}
                        className="w-full mt-4 text-[10px] font-black text-rose-400 uppercase tracking-widest hover:text-rose-600"
                    >
                        Tal vez luego
                    </button>
                </motion.div>
            </motion.div>
        )}
        {selectedLevel && levelContext && (
            <LessonView 
                level={selectedLevel} 
                subjectId={levelContext.subjectId}
                totalLevels={levelContext.totalLevels}
                onClose={() => {
                    setSelectedLevel(null);
                    setLevelContext(null);
                }} 
                onComplete={addXp} 
            />
        )}
        {selectedFault && (
            <DiagnosticView 
                fault={selectedFault} 
                onClose={() => setSelectedFault(null)}
                onComplete={addXp}
            />
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      <AIAdvisor />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <BioMedixApp />
    </ProgressProvider>
  );
}
