import React, { createContext, useContext, useState, useCallback } from 'react';

const AudioContext = createContext();

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

export const AudioProvider = ({ children }) => {
  const [currentAudio, setCurrentAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);

  const playSound = useCallback(async (soundPath, periodTitle) => {
    try {
      // Stop current audio if playing
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      }

      // For demonstration, we'll use Web Audio API to generate period-specific tones
      // In a real implementation, you would load actual audio files
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create different tones for different periods
      const toneConfigs = {
        'العصر الجاهلي': { frequency: 220, duration: 2000, type: 'sawtooth' },
        'بداية الإسلام': { frequency: 261.63, duration: 2500, type: 'sine' },
        'الهجرة النبوية': { frequency: 293.66, duration: 3000, type: 'triangle' },
        'الخلافة الراشدة': { frequency: 329.63, duration: 2800, type: 'sine' },
        'الدولة الأموية': { frequency: 349.23, duration: 3200, type: 'square' },
        'الدولة العباسية': { frequency: 392.00, duration: 3500, type: 'sine' }
      };

      const config = toneConfigs[periodTitle] || toneConfigs['العصر الجاهلي'];
      
      // Create oscillator for the main tone
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = config.frequency;
      oscillator.type = config.type;
      
      // Create envelope for smooth sound
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.3, audioContext.currentTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + config.duration / 1000);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + config.duration / 1000);
      
      setIsPlaying(true);
      
      // Clean up after sound finishes
      setTimeout(() => {
        setIsPlaying(false);
        audioContext.close();
      }, config.duration);

    } catch (error) {
      console.error('Error playing sound:', error);
      setIsPlaying(false);
    }
  }, [currentAudio, volume]);

  const stopSound = useCallback(() => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setCurrentAudio(null);
    }
    setIsPlaying(false);
  }, [currentAudio]);

  const setVolumeLevel = useCallback((newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolume(clampedVolume);
    if (currentAudio) {
      currentAudio.volume = clampedVolume;
    }
  }, [currentAudio]);

  const value = {
    playSound,
    stopSound,
    isPlaying,
    volume,
    setVolume: setVolumeLevel
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};