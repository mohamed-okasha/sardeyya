import React, { useState, useEffect, useCallback } from "react";
import { Helmet } from "react-helmet";
import { motion, AnimatePresence } from "framer-motion";
import TimelineCard from "../components/TimelineCard";
import { timelineData, timeScales } from "../data/timeline";
import "../styles/timeline.css";

const IndexPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentScale, setCurrentScale] = useState('yearly');
  const [subEventIndex, setSubEventIndex] = useState(0);
  const [audio, setAudio] = useState(null);

  // Get current data based on scale
  const getCurrentData = () => {
    const mainPeriod = timelineData[currentIndex];
    
    if (currentScale === 'yearly') {
      return {
        current: mainPeriod,
        previous: currentIndex > 0 ? timelineData[currentIndex - 1] : null,
        next: currentIndex < timelineData.length - 1 ? timelineData[currentIndex + 1] : null,
        isSubEvent: false
      };
    }
    
    // For sub-events (monthly/quarterly)
    const subEvents = mainPeriod.subEvents?.[currentScale] || [];
    if (subEvents.length === 0) {
      return {
        current: mainPeriod,
        previous: null,
        next: null,
        isSubEvent: false
      };
    }
    
    const currentSubEvent = subEvents[subEventIndex];
    const previousSubEvent = subEventIndex > 0 ? subEvents[subEventIndex - 1] : null;
    const nextSubEvent = subEventIndex < subEvents.length - 1 ? subEvents[subEventIndex + 1] : null;
    
    return {
      current: currentSubEvent,
      previous: previousSubEvent,
      next: nextSubEvent,
      isSubEvent: true,
      parentPeriod: mainPeriod
    };
  };

  const { current: currentPeriod, previous: previousPeriod, next: nextPeriod, isSubEvent, parentPeriod } = getCurrentData();

  // Navigation handler
  const handleNavigation = useCallback((direction) => {
    switch (direction) {
      case 'up':
        if (currentScale === 'yearly') {
          // Navigate between main periods
          if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setSubEventIndex(0); // Reset sub-event index
          }
        } else {
          // Navigate between sub-events
          if (subEventIndex > 0) {
            setSubEventIndex(subEventIndex - 1);
          }
        }
        break;
      case 'down':
        if (currentScale === 'yearly') {
          // Navigate between main periods
          if (currentIndex < timelineData.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSubEventIndex(0); // Reset sub-event index
          }
        } else {
          // Navigate between sub-events
          const subEvents = timelineData[currentIndex].subEvents?.[currentScale] || [];
          if (subEventIndex < subEvents.length - 1) {
            setSubEventIndex(subEventIndex + 1);
          }
        }
        break;
      case 'expand':
        // Cycle through scale levels for expansion
        const scaleKeys = Object.keys(timeScales);
        const currentScaleIndex = scaleKeys.indexOf(currentScale);
        const nextScaleIndex = (currentScaleIndex + 1) % scaleKeys.length;
        setCurrentScale(scaleKeys[nextScaleIndex]);
        setSubEventIndex(0); // Reset sub-event index when changing scale
        break;
      case 'contract':
        // Cycle backwards through scale levels
        const scaleKeysReverse = Object.keys(timeScales);
        const currentScaleIndexReverse = scaleKeysReverse.indexOf(currentScale);
        const prevScaleIndex = currentScaleIndexReverse === 0 
          ? scaleKeysReverse.length - 1 
          : currentScaleIndexReverse - 1;
        setCurrentScale(scaleKeysReverse[prevScaleIndex]);
        setSubEventIndex(0); // Reset sub-event index when changing scale
        break;
      default:
        break;
    }
  }, [currentIndex, currentScale, subEventIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          handleNavigation('up');
          break;
        case 'ArrowDown':
          event.preventDefault();
          handleNavigation('down');
          break;
        case 'ArrowRight':
          event.preventDefault();
          handleNavigation('expand');
          break;
        case 'ArrowLeft':
          event.preventDefault();
          handleNavigation('contract');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleNavigation]);

  // Audio handler
  const handlePlaySound = useCallback((soundPath) => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    // For now, we'll create a placeholder audio experience
    // In a real implementation, you would load actual audio files
    const newAudio = new Audio();
    
    // Placeholder: Use a beep or notification sound
    // You can replace this with actual historical period sounds
    newAudio.src = "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBDiG0fLNeSsFJHfH8N2QQAoUXrTp66hVFA==";
    
    newAudio.play().catch(error => {
      console.log("Audio playback failed:", error);
    });
    
    setAudio(newAudio);
  }, [audio]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [audio]);

  return (
    <>
      <Helmet>
        <title>الخط الزمني الفلسطيني</title>
        <meta name="description" content="خط زمني تفاعلي للتاريخ الفلسطيني من عهد هيرودوتس حتى اليوم" />
        <html lang="ar" dir="rtl" />
      </Helmet>
      
      <motion.div 
        className="app-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <AnimatePresence mode="wait">
          <TimelineCard
            key={`timeline-${currentIndex}-${currentScale}-${subEventIndex}`}
            currentPeriod={currentPeriod}
            previousPeriod={previousPeriod}
            nextPeriod={nextPeriod}
            onNavigate={handleNavigation}
            onPlaySound={handlePlaySound}
            scale={timeScales[currentScale]}
            isSubEvent={isSubEvent}
            parentPeriod={parentPeriod}
          />
        </AnimatePresence>
        
        {/* Timeline Scale Indicator */}
        <div className="timeline-scale">
          <div className="scale-title">المقياس الزمني</div>
          <div className="scale-markers">
            {Array.from({ length: timeScales[currentScale].divisions }, (_, i) => (
              <div 
                key={i}
                className="scale-marker"
                data-label={`${i + 1} ${timeScales[currentScale].unit}`}
              />
            ))}
          </div>
        </div>

        {/* Instructions */}
        <motion.div 
          className="instructions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={currentScale}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {currentScale === 'yearly' 
                ? 'استخدم الأسهم للتنقل: ↑↓ للفترات الرئيسية، ←→ لتغيير المقياس'
                : `استخدم الأسهم للتنقل: ↑↓ للأحداث الفرعية، ←→ لتغيير المقياس (${timeScales[currentScale].unit})`
              }
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </>
  );
};

export default IndexPage;