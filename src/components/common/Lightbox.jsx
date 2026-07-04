import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import styles from './Lightbox.module.css';

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Disable body scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onPrev, onNext]);

  if (currentIndex === null || !images || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        className={styles.overlay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Top Control Bar */}
        <div className={styles.topBar}>
          <span className={styles.imageTitle}>{currentImage.title}</span>
          <span className={styles.counter}>{currentIndex + 1} / {images.length}</span>
          <button 
            className={styles.closeBtn} 
            onClick={onClose} 
            aria-label="Close lightbox"
          >
            <FaTimes />
          </button>
        </div>

        {/* Content Container */}
        <div className={styles.contentContainer} onClick={(e) => e.stopPropagation()}>
          {/* Previous Button */}
          <button 
            className={`${styles.navBtn} ${styles.prevBtn}`} 
            onClick={onPrev}
            aria-label="Previous image"
          >
            <FaChevronLeft />
          </button>

          {/* Active Image */}
          <motion.div
            key={currentImage.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={styles.imageWrapper}
          >
            <img 
              src={currentImage.url} 
              alt={currentImage.title} 
              className={styles.lightboxImage} 
            />
          </motion.div>

          {/* Next Button */}
          <button 
            className={`${styles.navBtn} ${styles.nextBtn}`} 
            onClick={onNext}
            aria-label="Next image"
          >
            <FaChevronRight />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
