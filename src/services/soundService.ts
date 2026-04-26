class SoundService {
  private sounds: Record<string, HTMLAudioElement> = {};

  constructor() {
    // Standard audio URLs for UI sounds
    const soundUrls: Record<string, string> = {
      levelup: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
      success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
      correct: 'https://assets.mixkit.co/active_storage/sfx/2012/2012-preview.mp3',
      error: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
      wrong: 'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3',
      crown: 'https://assets.mixkit.co/active_storage/sfx/1429/1429-preview.mp3',
      life: 'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3',
      click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
    };

    if (typeof window !== 'undefined') {
      Object.entries(soundUrls).forEach(([key, url]) => {
        this.sounds[key] = new Audio(url);
        this.sounds[key].load();
      });
    }
  }

  play(soundName: string) {
    const sound = this.sounds[soundName];
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(() => {
        // Silently fail if interaction hasn't happened yet
      });
    }
  }
}

export const soundService = new SoundService();
