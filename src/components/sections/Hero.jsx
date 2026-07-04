import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaPlay, FaArrowDown } from 'react-icons/fa';
import styles from './Hero.module.css';

export default function Hero() {
  const containerRef = useRef(null);
  
  // Parallax hooks
  const { scrollY } = useScroll();
  
  // Transform scroll position to slower movement for parallax background
  const yBg = useTransform(scrollY, [0, 800], [0, 200]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);
  const scaleBg = useTransform(scrollY, [0, 800], [1, 1.15]);

  const handleScrollDown = (e) => {
    e.preventDefault();
    const element = document.getElementById('models');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className={styles.heroSection} ref={containerRef}>
      {/* Parallax Background */}
      <motion.div 
        className={styles.heroBg}
        style={{ y: yBg, scale: scaleBg }}
      >
        <div className={styles.overlay} />
        <img 
          src="https://images.unsplash.com/photo-1614162692292-7a56e774b909?w=1920&q=85&auto=format&fit=crop" 
          alt="Porsche 911 Carrera Front Dynamic Shot"
          className={styles.bgImage}
          loading="eager"
        />
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        className={styles.heroContent}
        style={{ opacity: opacityText }}
      >
        <div className={styles.badgeWrapper}>
          <motion.span 
            className={styles.badge}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            THE NEW 911 CARRERA GTS
          </motion.span>
        </div>

        <h1 className={styles.mainTitle}>
          <motion.span 
            className={styles.titleWord}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            SOUL,
          </motion.span>{' '}
          <motion.span 
            className={styles.titleWordAccent}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            ELECTRIFIED.
          </motion.span>
        </h1>

        <motion.p 
          className={styles.tagline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Engineering the future of high-end sports performance. Precision built for purists.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          className={styles.ctaWrapper}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <a 
            href="#models" 
            onClick={handleScrollDown}
            className={`${styles.ctaButton} ${styles.ctaPrimary}`}
          >
            Explore Models
          </a>
          <button 
            onClick={() => {
              const element = document.getElementById('performance');
              if (element) {
                const offset = 80;
                window.scrollTo({
                  top: element.getBoundingClientRect().top + window.pageYOffset - offset,
                  behavior: 'smooth'
                });
              }
            }}
            className={`${styles.ctaButton} ${styles.ctaSecondary}`}
          >
            <FaPlay className={styles.playIcon} /> Live Specs
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.a 
        href="#models" 
        onClick={handleScrollDown}
        className={styles.scrollDownIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className={styles.scrollText}>Discover More</span>
        <motion.div 
          className={styles.arrowIcon}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaArrowDown />
        </motion.div>
      </motion.a>
    </section>
  );
}
