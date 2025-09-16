import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const TimelineCard = ({ 
  currentPeriod, 
  previousPeriod, 
  nextPeriod, 
  onNavigate,
  onPlaySound,
  scale,
  isSubEvent,
  parentPeriod
}) => {
  // Animation variants
  const containerVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    },
    exit: { 
      opacity: 0, 
      y: -50,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  const cardVariants = {
    initial: { scale: 0.8, opacity: 0, rotateY: -15 },
    animate: { 
      scale: 1, 
      opacity: 1, 
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    exit: { 
      scale: 0.8, 
      opacity: 0, 
      rotateY: 15,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  const navigationVariants = {
    initial: { x: -30, opacity: 0 },
    animate: { 
      x: 0, 
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: { 
      x: 30, 
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  };

  const scaleChangeVariants = {
    initial: { rotateX: -90, opacity: 0 },
    animate: { 
      rotateX: 0, 
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    },
    exit: { 
      rotateX: 90, 
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  return (
    <motion.div 
      className="timeline-container" 
      dir="rtl"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Previous Period Navigation */}
      <AnimatePresence mode="wait">
        {previousPeriod && (
          <motion.div 
            className="navigation-section previous"
            variants={navigationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            key={`prev-${previousPeriod.id || previousPeriod.title}`}
          >
            <motion.button 
              className="nav-button up" 
              onClick={() => onNavigate('up')}
              aria-label="الفترة السابقة"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              ↑
            </motion.button>
            <motion.div 
              className="period-preview"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="date">{previousPeriod.date}</div>
              <div className="title">{previousPeriod.title}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Card */}
      <AnimatePresence mode="wait">
        <motion.div 
          className="main-card"
          key={`card-${currentPeriod.id || currentPeriod.title}-${scale.unit}`}
          variants={isSubEvent ? scaleChangeVariants : cardVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          layout
        >
          <AnimatePresence>
            {isSubEvent && parentPeriod && (
              <motion.div 
                className="parent-period-info"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
              >
                <span className="parent-label">من فترة:</span>
                <span className="parent-title">{parentPeriod.title}</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <motion.div 
            className="card-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.h1 
              className="period-title"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {currentPeriod.title}
            </motion.h1>
            <motion.div 
              className="period-date"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              {currentPeriod.date}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="card-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <p className="period-description">{currentPeriod.description}</p>
          </motion.div>

          <motion.div 
            className="card-footer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <motion.button 
              className="sound-button"
              onClick={() => onPlaySound(currentPeriod.sound)}
              aria-label="تشغيل الصوت"
              whileHover={{ scale: 1.1, rotate: 360 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              🔊
            </motion.button>
            
            <motion.div 
              className="scale-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              المقياس: {scale.unit}
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Next Period Navigation */}
      <AnimatePresence mode="wait">
        {nextPeriod && (
          <motion.div 
            className="navigation-section next"
            variants={navigationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            key={`next-${nextPeriod.id || nextPeriod.title}`}
          >
            <motion.div 
              className="period-preview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="date">{nextPeriod.date}</div>
              <div className="title">{nextPeriod.title}</div>
            </motion.div>
            <motion.button 
              className="nav-button down" 
              onClick={() => onNavigate('down')}
              aria-label="الفترة التالية"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              ↓
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scale Controls */}
      <motion.div 
        className="scale-controls"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <motion.button 
          className="scale-button"
          onClick={() => onNavigate('expand')}
          aria-label="توسيع المقياس"
          whileHover={{ 
            scale: 1.05, 
            x: -5,
            boxShadow: "0 10px 25px rgba(0,0,0,0.2)" 
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          ← توسيع المقياس
        </motion.button>
        <motion.button 
          className="scale-button"
          onClick={() => onNavigate('contract')}
          aria-label="تضييق المقياس"
          whileHover={{ 
            scale: 1.05, 
            x: 5,
            boxShadow: "0 10px 25px rgba(0,0,0,0.2)" 
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          تضييق المقياس →
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default TimelineCard;