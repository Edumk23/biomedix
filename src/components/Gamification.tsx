import React, { useState } from 'react';
import { 
  Trophy, 
  Flame, 
  Heart, 
  Crown, 
  Coins, 
  Shield, 
  User, 
  CheckCircle2, 
  ChevronRight, 
  Star,
  Lock,
  ShoppingBag,
  TrendingUp,
  Zap,
  Globe,
  Dna,
  Stethoscope,
  Microscope,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useProgress } from '../context/ProgressContext';
import { soundService } from '../services/soundService';

import { AVATARS, BANNERS, TITLES } from '../constants';

// --- Shop Component ---

export const ShopView = () => {
  const { progress, buyItem, updateAvatar, updateBanner, updateTitle } = useProgress();
  const [activeCategory, setActiveCategory] = useState<'boost' | 'avatar' | 'banner' | 'title'>('boost');

  const shopItems = [
    { 
        id: 'streak_shield', 
        name: 'Protector de Racha', 
        desc: 'Evita perder tu racha si olvidas practicar por un día.', 
        cost: 200, 
        icon: Shield, 
        color: 'text-indigo-400', 
        bg: 'bg-indigo-500/10',
        type: 'shield',
        owned: progress.streakShields
    },
    { 
        id: 'extra_lives', 
        name: 'Pack de Vidas+', 
        desc: 'Recupera hasta 5 vidas instantáneamente.', 
        cost: 450, 
        icon: Heart, 
        color: 'text-rose-400', 
        bg: 'bg-rose-500/10',
        type: 'life',
        owned: 0
    },
  ];

  const handleBuy = (itemId: string, cost: number, type: any) => {
    const success = buyItem(itemId, cost, type);
    if (success) {
        soundService.play('success');
    } else {
        soundService.play('error');
    }
  };

  const handleEquip = (itemId: string, type: 'avatar' | 'banner' | 'title') => {
    if (type === 'avatar') updateAvatar(itemId);
    if (type === 'banner') updateBanner(itemId);
    if (type === 'title') updateTitle(itemId);
    soundService.play('click');
  };

  const categories = [
    { id: 'boost', label: 'Items', icon: Zap },
    { id: 'avatar', label: 'Avatares', icon: User },
    { id: 'banner', label: 'Banners', icon: Crown },
    { id: 'title', label: 'Títulos', icon: Star },
  ];

  return (
    <div className="space-y-8 pb-32">
        <div className="flex items-center justify-between px-2">
            <div>
                <h2 className="text-3xl font-black text-slate-800 italic tracking-tighter">Bio<span className="text-indigo-500">Shop</span></h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Personaliza tu perfil BioMedix</p>
            </div>
            <div className="bg-white border border-slate-100 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-sm">
                <Coins size={16} className="text-indigo-500" />
                <span className="text-lg font-black text-slate-700 leading-none">{progress.bioCoins}</span>
            </div>
        </div>

        {/* Category Tabs */}
        <div className="flex bg-white p-1.5 rounded-[1.8rem] border border-slate-100 shadow-sm">
            {categories.map(cat => (
                <button
                    key={cat.id}
                    onClick={() => {
                        setActiveCategory(cat.id as any);
                        soundService.play('click');
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-[1.4rem] transition-all ${
                        activeCategory === cat.id 
                            ? 'bg-slate-900 text-white shadow-lg' 
                            : 'text-slate-400 hover:text-slate-600'
                    }`}
                >
                    <cat.icon size={14} />
                    <span className="text-[9px] font-black uppercase tracking-widest">{cat.label}</span>
                </button>
            ))}
        </div>

        <AnimatePresence mode="wait">
            {activeCategory === 'boost' && (
                <motion.section 
                    key="boost"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                >
                    <div className="grid gap-4">
                        {shopItems.map(item => (
                            <motion.div 
                                key={item.id}
                                whileTap={{ scale: 0.98 }}
                                className="bg-white border border-slate-100 p-4 rounded-[2rem] flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center ${item.color}`}>
                                        <item.icon size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-slate-800 font-black text-sm uppercase italic tracking-tight">{item.name}</h4>
                                        <p className="text-[10px] font-medium text-slate-500 leading-tight pr-4">{item.desc}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => handleBuy(item.id, item.cost, item.type)}
                                    className="bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-3 rounded-2xl font-black text-xs transition-colors flex items-center gap-2 shadow-lg shadow-indigo-500/20 border-b-4 border-indigo-700 active:border-b-0 active:translate-y-1"
                                >
                                    <Coins size={14} />
                                    {item.cost}
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            )}

            {activeCategory === 'avatar' && (
                <motion.section 
                    key="avatar"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-2 gap-4"
                >
                    {AVATARS.map(avatar => {
                        const isOwned = progress.ownedAvatars.includes(avatar.id);
                        const isSelected = progress.currentAvatar === avatar.id;
                        const Icon = avatar.icon;

                        return (
                            <motion.div 
                                key={avatar.id}
                                className={`p-4 rounded-[2.5rem] border-2 transition-all relative flex flex-col items-center text-center ${
                                    isSelected ? 'bg-indigo-50 border-indigo-200 shadow-inner' : 'bg-white border-slate-100 shadow-sm'
                                }`}
                            >
                                <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-3 shadow-sm ${
                                    isSelected ? `${avatar.color} text-white shadow-indigo-500/20` : 'bg-slate-100 text-slate-400'
                                }`}>
                                    <Icon size={32} />
                                </div>
                                <h4 className={`text-[10px] font-black uppercase italic ${isSelected ? 'text-indigo-600' : 'text-slate-500'}`}>
                                    {avatar.name}
                                </h4>
                                <div className="mt-4 w-full">
                                    {isOwned ? (
                                        <button 
                                            onClick={() => handleEquip(avatar.id, 'avatar')}
                                            disabled={isSelected}
                                            className={`w-full py-2 rounded-xl font-black text-[8px] uppercase tracking-widest transition-colors ${
                                                isSelected ? 'bg-indigo-100 text-indigo-500 cursor-default' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                            }`}
                                        >
                                            {isSelected ? 'Equipado' : 'Equipar'}
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => handleBuy(avatar.id, avatar.cost, 'avatar')}
                                            className="w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-black text-[8px] uppercase tracking-widest flex items-center justify-center gap-1 shadow-lg shadow-indigo-500/10 border-b-4 border-indigo-700 active:border-b-0 active:translate-y-1"
                                        >
                                            <Coins size={10} />
                                            {avatar.cost}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.section>
            )}

            {activeCategory === 'banner' && (
                <motion.section 
                    key="banner"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid gap-4"
                >
                    {BANNERS.map(banner => {
                        const isOwned = progress.ownedBanners.includes(banner.id);
                        const isSelected = progress.currentBanner === banner.id;

                        return (
                            <motion.div 
                                key={banner.id}
                                className={`p-5 rounded-[2rem] border-2 transition-all flex items-center justify-between gap-4 ${
                                    isSelected ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 bg-white'
                                }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-24 h-10 rounded-xl ${banner.background} ${banner.border} border-2 overflow-hidden relative shadow-inner`}>
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />
                                    </div>
                                    <h4 className={`text-xs font-black uppercase italic ${isSelected ? 'text-indigo-600' : 'text-slate-600'}`}>
                                        {banner.name}
                                    </h4>
                                </div>
                                <div>
                                    {isOwned ? (
                                        <button 
                                            onClick={() => handleEquip(banner.id, 'banner')}
                                            disabled={isSelected}
                                            className={`px-4 py-2 rounded-xl font-black text-[8px] uppercase tracking-widest transition-colors ${
                                                isSelected ? 'bg-indigo-100 text-indigo-500 cursor-default' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                            }`}
                                        >
                                            {isSelected ? 'Equipado' : 'Equipar'}
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => handleBuy(banner.id, banner.cost, 'banner')}
                                            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-black text-[8px] uppercase tracking-widest flex items-center justify-center gap-1 shadow-lg shadow-indigo-500/10 border-b-4 border-indigo-700 active:border-b-0 active:translate-y-1"
                                        >
                                            <Coins size={10} />
                                            {banner.cost}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.section>
            )}

            {activeCategory === 'title' && (
                <motion.section 
                    key="title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid gap-3"
                >
                    {TITLES.map(title => {
                        const isOwned = progress.ownedTitles.includes(title.id);
                        const isSelected = progress.currentTitle === title.id;

                        return (
                            <motion.div 
                                key={title.id}
                                className={`p-4 rounded-3xl border-2 transition-all flex items-center justify-between ${
                                    isSelected ? 'bg-indigo-900 border-indigo-500' : 'bg-white border-slate-100'
                                }`}
                            >
                                <div className={`text-sm font-black uppercase italic tracking-tighter ${isSelected ? 'text-white' : title.style}`}>
                                    {title.name}
                                </div>
                                <div>
                                    {isOwned ? (
                                        <button 
                                            onClick={() => handleEquip(title.id, 'title')}
                                            disabled={isSelected}
                                            className={`px-6 py-2 rounded-[1.2rem] font-black text-[8px] uppercase tracking-widest transition-colors ${
                                                isSelected ? 'bg-indigo-800 text-indigo-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                            }`}
                                        >
                                            {isSelected ? 'Equipado' : 'Equipar'}
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => handleBuy(title.id, title.cost, 'title')}
                                            className="px-6 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-[1.2rem] font-black text-[8px] uppercase tracking-widest flex items-center justify-center gap-1 shadow-lg shadow-indigo-500/10 border-b-4 border-indigo-700 active:border-b-0 active:translate-y-1"
                                        >
                                            <Coins size={10} />
                                            {title.cost}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.section>
            )}
        </AnimatePresence>
    </div>
  );
};

// --- Leaderboard Component ---

export const LeaderboardView = () => {
  const { progress } = useProgress();

  const mockUsers = [
    { name: 'Dra. Valentina', xp: 12500, avatar: Stethoscope, id: 'u1', color: 'text-emerald-400' },
    { name: 'Dr. House (Bot)', xp: 8200, avatar: Microscope, id: 'u2', color: 'text-indigo-400' },
    { name: 'Tú', xp: progress.xp, avatar: User, id: 'me', color: 'text-amber-400', isMe: true },
    { name: 'BioRobot-X', xp: 5400, avatar: Cpu, id: 'u3', color: 'text-slate-400' },
    { name: 'Sara Miller', xp: 3200, avatar: Heart, id: 'u4', color: 'text-rose-400' },
    { name: 'Alex Tech', xp: 2100, avatar: Dna, id: 'u5', color: 'text-blue-400' },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="space-y-8 pb-32">
        <div className="flex items-center justify-between px-2">
            <div>
                <h2 className="text-3xl font-black text-slate-800 italic tracking-tighter">Bio<span className="text-amber-500">Legends</span></h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Ranking Semanal - Liga Platino</p>
            </div>
            <div className="bg-amber-100 border border-amber-200 p-3 rounded-2xl flex flex-col items-center gap-1 shadow-sm">
                <Globe size={16} className="text-amber-600" />
                <span className="text-[7px] font-black text-amber-600 uppercase tracking-widest">Global</span>
            </div>
        </div>

        <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-xl relative">
            {mockUsers.map((user, i) => {
                const avatarObj = user.isMe 
                    ? (AVATARS.find(a => a.id === progress.currentAvatar) || AVATARS[0])
                    : { icon: user.avatar, color: 'bg-slate-50' };
                
                const Icon = avatarObj.icon;
                const avatarColor = user.isMe ? avatarObj.color : 'bg-slate-50';
                const iconColor = user.isMe ? 'text-white' : user.color;
                
                return (
                    <motion.div 
                        key={user.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`flex items-center justify-between p-5 border-b border-slate-50 relative ${
                            user.isMe ? 'bg-indigo-50/50' : ''
                        }`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-6 text-center text-xs font-black text-slate-300 italic">
                                {i + 1}
                            </div>
                            <div className={`w-12 h-12 ${avatarColor} rounded-2xl flex items-center justify-center ${iconColor} border border-slate-100 shadow-sm transition-colors`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <div className="text-sm font-black text-slate-800 uppercase italic tracking-tight">
                                    {user.name} 
                                    {user.isMe && <span className="ml-2 text-[8px] bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded-full not-italic">TÚ</span>}
                                </div>
                                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{(user.isMe && TITLES.find(t => t.id === progress.currentTitle)?.name) || 'Estudiante de Medicina'}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm font-black text-slate-800 tabular-nums">{user.xp.toLocaleString()}</div>
                            <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">XP</div>
                        </div>
                        
                        {i < 3 && (
                            <div className="absolute top-2 right-2">
                                <Crown size={12} className={i === 0 ? 'text-amber-400' : i === 1 ? 'text-slate-300' : 'text-amber-700'} />
                            </div>
                        )}
                    </motion.div>
                );
            })}
        </div>

        <div className="bg-indigo-500 p-6 rounded-[2.5rem] flex items-center justify-between shadow-xl shadow-indigo-500/20 border-b-6 border-indigo-700">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white">
                    <TrendingUp size={24} />
                </div>
                <div>
                    <h5 className="text-[10px] font-black text-indigo-100 uppercase tracking-[0.2em] leading-none mb-1">Zona de Ascenso</h5>
                    <p className="text-xs font-medium text-white/80">Estás en el top 5% de la semana.</p>
                </div>
            </div>
            <div className="bg-white/20 p-2 rounded-xl">
                <ChevronRight size={16} className="text-white" />
            </div>
        </div>
    </div>
  );
};

// --- Daily Missions Component ---

export const DailyMissionsView = () => {
  const { progress, claimMission } = useProgress();

  return (
    <div className="space-y-8 pb-32">
        <div className="flex items-center justify-between px-2">
            <div>
                <h2 className="text-3xl font-black text-slate-800 italic tracking-tighter">Bio<span className="text-emerald-500">Goals</span></h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Nuevas misiones cada 24 horas</p>
            </div>
            <div className="bg-white border border-slate-100 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-sm">
                <Flame size={16} className="text-orange-500" />
                <span className="text-lg font-black text-slate-700 leading-none">{progress.streak}</span>
            </div>
        </div>

        <div className="grid gap-4">
            {progress.dailyMissions.map(mission => (
                <motion.div 
                    key={mission.id}
                    className={`bg-white border transition-all rounded-[2.5rem] p-6 relative overflow-hidden shadow-sm ${
                        mission.claimed ? 'opacity-50 grayscale border-slate-100' : 
                        mission.completed ? 'border-emerald-500/50 shadow-xl shadow-emerald-500/5' : 'border-slate-100'
                    }`}
                >
                    {mission.completed && !mission.claimed && (
                        <div className="absolute top-0 right-0 p-4">
                            <motion.div 
                                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                <ShoppingBag className="text-emerald-500" />
                            </motion.div>
                        </div>
                    )}
                    
                    <div className="mb-4">
                        <h4 className="text-lg font-black text-slate-800 uppercase italic tracking-tight flex items-center gap-2">
                            {mission.title}
                            {mission.completed && <CheckCircle2 size={16} className="text-emerald-500" />}
                        </h4>
                        <p className="text-[11px] font-medium text-slate-400 mt-1 uppercase tracking-widest italic">{mission.description}</p>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest italic">
                                <span className={mission.completed ? 'text-emerald-500' : 'text-slate-400'}>Progreso</span>
                                <span className="text-slate-700 tabular-nums">{mission.current} / {mission.goal}</span>
                            </div>
                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(100, (mission.current / mission.goal) * 100)}%` }}
                                    className={`h-full rounded-full ${mission.completed ? 'bg-emerald-500 shadow-[0_0_15px_#10b981]' : 'bg-indigo-500'}`}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                                    <Trophy size={10} className="text-amber-500" />
                                    <span className="text-[10px] font-black text-slate-700">{mission.reward.xp}</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                                    <Coins size={10} className="text-indigo-500" />
                                    <span className="text-[10px] font-black text-slate-700">{mission.reward.biocoins}</span>
                                </div>
                            </div>

                            {mission.completed ? (
                                <motion.button 
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                        claimMission(mission.id);
                                        soundService.play('success');
                                    }}
                                    disabled={mission.claimed}
                                    className={`px-6 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl transition-all border-b-4 ${
                                        mission.claimed ? 'bg-slate-200 text-slate-400 border-none' : 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-emerald-500/20 border-emerald-700 active:border-b-0 active:translate-y-1'
                                    }`}
                                >
                                    {mission.claimed ? 'Reclamado' : 'Reclamar'}
                                </motion.button>
                            ) : (
                                <div className="px-4 py-2 bg-slate-100 rounded-xl text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] border border-slate-200">
                                    En curso
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    </div>
  );
};
