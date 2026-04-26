import { 
  User, 
  Microscope, 
  Stethoscope, 
  Cpu, 
  Dna, 
  Zap, 
  Flame, 
  Shield, 
  Heart, 
  Award, 
  Trophy, 
  Crown,
  Sparkles,
  CircuitBoard,
  Atom,
  FlaskConical,
  Wind,
  Layers
} from 'lucide-react';

export const AVATARS = [
  { id: 'av_default', name: 'Estudiante', cost: 0, icon: User, color: 'bg-slate-400' },
  { id: 'av_scientist', name: 'Científico Jr', cost: 0, icon: Microscope, color: 'bg-emerald-500' },
  { id: 'av_surgeon', name: 'Neurocirujano', cost: 500, icon: Stethoscope, color: 'bg-indigo-500' },
  { id: 'av_robotist', name: 'Biorobótico', cost: 1200, icon: Cpu, color: 'bg-amber-500' },
  { id: 'av_geneticist', name: 'Genetista Alpha', cost: 2500, icon: Dna, color: 'bg-rose-500' },
  { id: 'av_cyber', name: 'Cyber-Bio', cost: 4000, icon: Zap, color: 'bg-cyan-500' },
  { id: 'av_master', name: 'Maestro Clínico', cost: 7500, icon: Award, color: 'bg-purple-600' },
];

export const BANNERS = [
  { id: 'bn_default', name: 'Básico', cost: 0, background: 'bg-slate-900', border: 'border-slate-800' },
  { id: 'bn_forest', name: 'Bio-Orgánico', cost: 300, background: 'bg-emerald-900', border: 'border-emerald-800' },
  { id: 'bn_sunset', name: 'Laboratorio Rojo', cost: 600, background: 'bg-rose-900', border: 'border-rose-800' },
  { id: 'bn_ocean', name: 'Tecnología Azul', cost: 900, background: 'bg-sky-900', border: 'border-sky-800' },
  { id: 'bn_royal', name: 'Élite Dorada', cost: 1500, background: 'bg-amber-900', border: 'border-amber-800' },
  { id: 'bn_void', name: 'Vacío Digital', cost: 2000, background: 'bg-black', border: 'border-indigo-900' },
  { id: 'bn_neon', name: 'Neo-Bio', cost: 3500, background: 'bg-fuchsia-900', border: 'border-pink-800' },
];

export const TITLES = [
  { id: 'tl_cadet', name: 'Cadete', cost: 0, style: 'text-slate-400' },
  { id: 'tl_technician', name: 'Técnico', cost: 200, style: 'text-emerald-400' },
  { id: 'tl_engineer', name: 'Ingeniero', cost: 500, style: 'text-indigo-400' },
  { id: 'tl_chief', name: 'Jefe de Sala', cost: 1000, style: 'text-amber-400' },
  { id: 'tl_visionary', name: 'Visionario', cost: 2500, style: 'text-cyan-400' },
  { id: 'tl_legend', name: 'Leyenda Viva', cost: 5000, style: 'text-rose-400 font-bold underline' },
];
