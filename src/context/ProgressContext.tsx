import React, { createContext, useContext, useState, useEffect } from 'react';

interface DailyMission {
  id: string;
  title: string;
  description: string;
  type: 'lessons' | 'perfect' | 'xp' | 'biocoins';
  goal: number;
  current: number;
  completed: boolean;
  claimed: boolean;
  reward: { xp: number; biocoins: number };
}

interface Progress {
  xp: number;
  level: number;
  completedLessons: string[];
  perfectLessons: string[];
  achievements: string[];
  completedSubjects: string[];
  lives: number;
  lastLifeRefill: number;
  streak: number;
  lastActiveDate: string;
  bioCoins: number;
  streakShields: number;
  currentAvatar: string | null;
  ownedAvatars: string[];
  currentBanner: string | null;
  ownedBanners: string[];
  currentTitle: string | null;
  ownedTitles: string[];
  dailyMissions: DailyMission[];
  lastMissionUpdate: string;
}

interface ProgressContextType {
  progress: Progress;
  addXp: (amount: number) => void;
  addBioCoins: (amount: number) => void;
  completeLesson: (lessonId: string, subjectId: string, totalLevels: number, isPerfect?: boolean) => void;
  addAchievement: (achievementId: string) => void;
  useLife: () => boolean; // returns false if no lives left
  buyItem: (itemId: string, cost: number, itemType: 'shield' | 'life' | 'avatar' | 'banner' | 'title') => boolean;
  claimMission: (missionId: string) => void;
  updateAvatar: (avatarId: string) => void;
  updateBanner: (bannerId: string) => void;
  updateTitle: (titleId: string) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const MISSION_POOL: Omit<DailyMission, 'current' | 'completed' | 'claimed'>[] = [
  { id: 'm1', title: 'Erudito Digital', description: 'Completa 2 lecciones', type: 'lessons', goal: 2, reward: { xp: 50, biocoins: 20 } },
  { id: 'm2', title: 'Precisión Quirúrgica', description: 'Logra 1 lección perfecta', type: 'perfect', goal: 1, reward: { xp: 100, biocoins: 50 } },
  { id: 'm3', title: 'Energía Vital', description: 'Gana 150 de XP', type: 'xp', goal: 150, reward: { xp: 50, biocoins: 30 } },
  { id: 'm4', title: 'Inversión Saludable', description: 'Gana 40 BioCoins en lecciones', type: 'biocoins', goal: 40, reward: { xp: 40, biocoins: 20 } },
  { id: 'm5', title: 'Maratón Bio', description: 'Completa 4 lecciones', type: 'lessons', goal: 4, reward: { xp: 120, biocoins: 50 } },
  { id: 'm6', title: 'Foco Absoluto', description: 'Logra 2 lecciones perfectas', type: 'perfect', goal: 2, reward: { xp: 180, biocoins: 80 } },
  { id: 'm7', title: 'Especialista en XP', description: 'Gana 400 de XP', type: 'xp', goal: 400, reward: { xp: 150, biocoins: 70 } },
  { id: 'm8', title: 'Acumulador de BioLabs', description: 'Gana 100 BioCoins', type: 'biocoins', goal: 100, reward: { xp: 80, biocoins: 60 } },
  { id: 'm9', title: 'Práctica Intensiva', description: 'Completa 1 lección', type: 'lessons', goal: 1, reward: { xp: 25, biocoins: 10 } },
  { id: 'm10', title: 'Maestría Técnica', description: 'Gana 250 de XP', type: 'xp', goal: 250, reward: { xp: 75, biocoins: 40 } },
  { id: 'm11', title: 'Héroe del Scanner', description: 'Completa 3 lecciones', type: 'lessons', goal: 3, reward: { xp: 80, biocoins: 35 } },
  { id: 'm12', title: 'Pulso de Acero', description: 'Logra 3 lecciones perfectas', type: 'perfect', goal: 3, reward: { xp: 300, biocoins: 150 } },
  { id: 'm13', title: 'Cazador de Fortunas', description: 'Gana 200 BioCoins', type: 'biocoins', goal: 200, reward: { xp: 150, biocoins: 100 } },
  { id: 'm14', title: 'Mente Incansable', description: 'Gana 600 de XP', type: 'xp', goal: 600, reward: { xp: 250, biocoins: 120 } },
  { id: 'm15', title: 'Aprendizaje Veloz', description: 'Completa 1 lección perfecta', type: 'perfect', goal: 1, reward: { xp: 120, biocoins: 60 } },
];

const getRandomMissions = (count: number = 3): DailyMission[] => {
    const shuffled = [...MISSION_POOL].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map(m => ({
        ...m,
        current: 0,
        completed: false,
        claimed: false
    }));
};

const DEFAULT_MISSIONS = getRandomMissions();

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<Progress>(() => {
    const saved = localStorage.getItem('biomedix_progress');
    const today = new Date().toISOString().split('T')[0];
    
    const defaultProgress: Progress = {
      xp: 0,
      level: 1,
      completedLessons: [],
      perfectLessons: [],
      achievements: [],
      completedSubjects: [],
      lives: 3,
      lastLifeRefill: Date.now(),
      streak: 0,
      lastActiveDate: '',
      bioCoins: 100,
      streakShields: 0,
      currentAvatar: 'av_default',
      ownedAvatars: ['av_default'],
      currentBanner: 'bn_default',
      ownedBanners: ['bn_default'],
      currentTitle: 'tl_cadet',
      ownedTitles: ['tl_cadet'],
      dailyMissions: getRandomMissions(),
      lastMissionUpdate: today
    };
    if (!saved) return defaultProgress;
    const parsed = JSON.parse(saved);
    
    // Check if we need to rotate missions on load
    if (parsed.lastMissionUpdate !== today) {
        parsed.dailyMissions = getRandomMissions();
        parsed.lastMissionUpdate = today;
    }

    return { ...defaultProgress, ...parsed };
  });

  useEffect(() => {
    localStorage.setItem('biomedix_progress', JSON.stringify(progress));
  }, [progress]);

  // Handle Daily Missions and Streak Logic
  useEffect(() => {
    const dateStr = new Date().toISOString().split('T')[0];
    
    setProgress(prev => {
        let updates: Partial<Progress> = {};
        
        // Daily Mission Update (for when the app stays open across midnight)
        if (prev.lastMissionUpdate !== dateStr) {
            updates.dailyMissions = getRandomMissions();
            updates.lastMissionUpdate = dateStr;
        }

        // Streak Logic
        if (prev.lastActiveDate !== dateStr) {
            const lastDate = prev.lastActiveDate ? new Date(prev.lastActiveDate) : null;
            const currentDate = new Date(dateStr);
            
            let newStreak = prev.streak;
            let newShields = prev.streakShields;
            
            if (!lastDate) {
                newStreak = 1;
            } else {
                const lastDateTime = new Date(prev.lastActiveDate).getTime();
                const currentDateTime = currentDate.getTime();
                const diffTime = currentDateTime - lastDateTime;
                const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
                
                if (diffDays === 1) {
                    newStreak += 1;
                } else if (diffDays > 1) {
                    if (newShields > 0) {
                        newShields -= 1;
                        // Keep streak if shield was used
                    } else {
                        newStreak = 1;
                    }
                }
            }
            updates.streak = newStreak;
            updates.streakShields = newShields;
            updates.lastActiveDate = dateStr;
        }
        
        if (Object.keys(updates).length > 0) {
            return { ...prev, ...updates };
        }
        return prev;
    });
  }, []);

  const resetProgress = () => {
    const today = new Date().toISOString().split('T')[0];
    const defaultProgress: Progress = {
      xp: 0,
      level: 1,
      completedLessons: [],
      perfectLessons: [],
      achievements: [],
      completedSubjects: [],
      lives: 3,
      lastLifeRefill: Date.now(),
      streak: 0,
      lastActiveDate: today,
      bioCoins: 100,
      streakShields: 0,
      currentAvatar: 'av_default',
      ownedAvatars: ['av_default'],
      currentBanner: 'bn_default',
      ownedBanners: ['bn_default'],
      currentTitle: 'tl_cadet',
      ownedTitles: ['tl_cadet'],
      dailyMissions: getRandomMissions(),
      lastMissionUpdate: today
    };
    setProgress(defaultProgress);
  };

  // Logic to refill lives every 2 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev.lives >= 5) return prev; // Bonus lives can exceed 3 but refill only to 5 for premium vibe
        
        if (prev.lives >= 3) return prev;
        
        const now = Date.now();
        const elapsed = now - prev.lastLifeRefill;
        const refillTime = 2 * 60 * 1000; // 2 minutes

        if (elapsed >= refillTime) {
          const newLives = Math.min(3, prev.lives + 1);
          return {
            ...prev,
            lives: newLives,
            lastLifeRefill: now
          };
        }
        return prev;
      });
    }, 10000); 

    return () => clearInterval(interval);
  }, []);

  const addXp = (amount: number) => {
    setProgress(prev => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 1000) + 1;
      
      // Update missions for XP
      const updatedMissions = prev.dailyMissions.map(m => {
        if (m.type === 'xp' && !m.completed) {
            const nextVal = m.current + amount;
            return { ...m, current: nextVal, completed: nextVal >= m.goal };
        }
        return m;
      });

      return { ...prev, xp: newXp, level: newLevel, dailyMissions: updatedMissions };
    });
  };

  const addBioCoins = (amount: number) => {
    setProgress(prev => {
        const updatedMissions = prev.dailyMissions.map(m => {
            if (m.type === 'biocoins' && !m.completed) {
                const nextVal = m.current + amount;
                return { ...m, current: nextVal, completed: nextVal >= m.goal };
            }
            return m;
        });
        return { ...prev, bioCoins: prev.bioCoins + amount, dailyMissions: updatedMissions };
    });
  };

  const completeLesson = (lessonId: string, subjectId: string, totalLevels: number, isPerfect: boolean = false) => {
    setProgress(prev => {
      const alreadyCompleted = prev.completedLessons.includes(lessonId);
      const newCompletedLessons = alreadyCompleted 
        ? prev.completedLessons 
        : [...prev.completedLessons, lessonId];
      
      const alreadyPerfect = prev.perfectLessons.includes(lessonId);
      const newPerfectLessons = (isPerfect && !alreadyPerfect)
        ? [...prev.perfectLessons, lessonId]
        : prev.perfectLessons;
      
      // Update missions for lessons/perfection
      const updatedMissions = prev.dailyMissions.map(m => {
        if (m.completed) return m;
        if (m.type === 'lessons') {
            const nextVal = m.current + 1;
            return { ...m, current: nextVal, completed: nextVal >= m.goal };
        }
        if (m.type === 'perfect' && isPerfect) {
            const nextVal = m.current + 1;
            return { ...m, current: nextVal, completed: nextVal >= m.goal };
        }
        return m;
      });
      
      // Check if subject is now complete
      const isNowComplete = !prev.completedSubjects.includes(subjectId) && 
        newCompletedLessons.filter(id => {
            if (subjectId === 'electronica') return id.startsWith('e');
            if (subjectId === 'morfofisiologia') return id.startsWith('m') && !id.startsWith('im');
            if (subjectId === 'imageneologia') return id.startsWith('im');
            if (subjectId === 'seguridad') return id.startsWith('s') && !id.startsWith('sv');
            if (subjectId === 'soportevida') return id.startsWith('sv');
            return false;
        }).length >= totalLevels;

      const newCompletedSubjects = isNowComplete 
        ? [...prev.completedSubjects, subjectId]
        : prev.completedSubjects;

      const newAchievements = isNowComplete
        ? [...prev.achievements, `medal_${subjectId}`]
        : prev.achievements;

      // Add biocoins for completion
      const coinReward = isPerfect ? 25 : 15;

      return {
        ...prev,
        completedLessons: newCompletedLessons,
        perfectLessons: newPerfectLessons,
        completedSubjects: newCompletedSubjects,
        achievements: newAchievements,
        bioCoins: prev.bioCoins + coinReward,
        dailyMissions: updatedMissions
      };
    });
  };

  const claimMission = (missionId: string) => {
    setProgress(prev => {
        const mission = prev.dailyMissions.find(m => m.id === missionId);
        if (!mission || !mission.completed || mission.claimed) return prev;

        const updatedMissions = prev.dailyMissions.map(m => 
            m.id === missionId ? { ...m, claimed: true } : m
        );

        return {
            ...prev,
            dailyMissions: updatedMissions,
            xp: prev.xp + mission.reward.xp,
            bioCoins: prev.bioCoins + mission.reward.biocoins
        };
    });
  };

  const buyItem = (itemId: string, cost: number, itemType: 'shield' | 'life' | 'avatar' | 'banner' | 'title') => {
    let success = false;
    setProgress(prev => {
        if (prev.bioCoins < cost) return prev;
        
        success = true;
        let updates: Partial<Progress> = { bioCoins: prev.bioCoins - cost };
        
        if (itemType === 'shield') updates.streakShields = prev.streakShields + 1;
        if (itemType === 'life') updates.lives = Math.min(10, prev.lives + 5);
        if (itemType === 'avatar') {
            updates.ownedAvatars = prev.ownedAvatars.includes(itemId) 
                ? prev.ownedAvatars 
                : [...prev.ownedAvatars, itemId];
            updates.currentAvatar = itemId;
        }
        if (itemType === 'banner') {
            updates.ownedBanners = prev.ownedBanners.includes(itemId) 
                ? prev.ownedBanners 
                : [...prev.ownedBanners, itemId];
            updates.currentBanner = itemId;
        }
        if (itemType === 'title') {
            updates.ownedTitles = prev.ownedTitles.includes(itemId) 
                ? prev.ownedTitles 
                : [...prev.ownedTitles, itemId];
            updates.currentTitle = itemId;
        }
        
        return { ...prev, ...updates };
    });
    return success;
  };

  const updateAvatar = (avatarId: string) => {
    setProgress(prev => ({
        ...prev,
        currentAvatar: avatarId
    }));
  };

  const updateBanner = (bannerId: string) => {
    setProgress(prev => ({
        ...prev,
        currentBanner: bannerId
    }));
  };

  const updateTitle = (titleId: string) => {
    setProgress(prev => ({
        ...prev,
        currentTitle: titleId
    }));
  };

  const addAchievement = (achievementId: string) => {
    setProgress(prev => ({
      ...prev,
      achievements: prev.achievements.includes(achievementId)
        ? prev.achievements
        : [...prev.achievements, achievementId]
    }));
  };

  const useLife = () => {
    let success = false;
    setProgress(prev => {
      if (prev.lives > 0) {
        success = true;
        const now = Date.now();
        return { 
          ...prev, 
          lives: prev.lives - 1,
          lastLifeRefill: prev.lives === 3 ? now : prev.lastLifeRefill 
        };
      }
      return prev;
    });
    return success;
  };

  return (
    <ProgressContext.Provider value={{ 
        progress, 
        addXp, 
        addBioCoins,
        completeLesson, 
        addAchievement, 
        useLife, 
        buyItem,
        claimMission,
        updateAvatar,
        updateBanner,
        updateTitle,
        resetProgress 
    }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used within ProgressProvider');
  return context;
};
