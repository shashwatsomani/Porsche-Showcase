import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './LoadingScreen.module.css';

export default function LoadingScreen({ onFinished }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer;
    const duration = 1200; // total animation time in ms
    const intervalTime = 16; // ~60fps step
    const totalSteps = duration / intervalTime;
    let currentStep = 0;

    timer = setInterval(() => {
      currentStep++;
      // Custom easeOut-like acceleration for organic feel
      const progressFraction = currentStep / totalSteps;
      const easedFraction = 1 - Math.pow(1 - progressFraction, 3); // Cubic easeOut
      const nextProgress = Math.min(100, easedFraction * 100);

      setProgress(nextProgress);

      if (currentStep >= totalSteps) {
        clearInterval(timer);
        // Fire finish callback after a small delay for a visual pause at 100%
        const delayTimer = setTimeout(() => {
          onFinished();
        }, 400);
        return () => clearTimeout(delayTimer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <motion.div 
      className={styles.loadingContainer}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className={styles.logoWrapper}>
        <motion.h1 
          className={styles.logoText}
          initial={{ letterSpacing: '0.7em', opacity: 0, filter: 'blur(10px)' }}
          animate={{ letterSpacing: '0.3em', opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
        >
          PORSCHE
        </motion.h1>
        
        <div className={styles.progressContainer}>
          <div className={styles.progressTrack}>
            <motion.div 
              className={styles.progressBar}
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <span className={styles.percentageText}>
            {Math.floor(progress).toString().padStart(3, '0')}%
          </span>
        </div>

        <motion.p
          className={styles.subtext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          ENGINEERED FOR DREAMS
        </motion.p>
      </div>
    </motion.div>
  );
}
