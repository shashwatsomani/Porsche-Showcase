import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaBolt, FaTachometerAlt, FaHourglassHalf, FaDollarSign, FaPhoneAlt } from 'react-icons/fa';
import { models } from '../../data/models';
import ModelCard from '../ui/ModelCard';
import styles from './FeaturedModels.module.css';

const categories = [
  { label: 'All Models', value: 'all' },
  { label: 'Sports Cars', value: 'sports' },
  { label: 'SUVs', value: 'suv' },
  { label: 'Electric & Sedans', value: 'electric-sedan' },
];

export default function FeaturedModels() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedModel, setSelectedModel] = useState(null);

  // Filter logic
  const filteredModels = models.filter((model) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'sports') {
      return ['Sports Car', 'Roadster', 'Track'].includes(model.category);
    }
    if (selectedCategory === 'suv') {
      return ['SUV', 'Compact SUV'].includes(model.category);
    }
    if (selectedCategory === 'electric-sedan') {
      return ['Electric', 'Sedan'].includes(model.category);
    }
    return true;
  });

  const handleLearnMore = (model) => {
    setSelectedModel(model);
    // Disable body scroll when modal is open
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedModel(null);
    // Restore body scroll
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="models" className={`section ${styles.modelsSection}`}>
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Fleet</span>
          <h2 className="section-title">FEATURED MODELS</h2>
          <p className="section-subtitle">
            Explore our lineup of high-performance vehicles. Crafted with luxury, heritage, and pure racing DNA.
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filterContainer}>
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`${styles.filterBtn} ${selectedCategory === cat.value ? styles.filterActive : ''}`}
              onClick={() => setSelectedCategory(cat.value)}
            >
              {cat.label}
              {selectedCategory === cat.value && (
                <motion.span
                  layoutId="activeFilterBg"
                  className={styles.activeFilterBg}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Models Grid */}
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredModels.map((model) => (
              <motion.div
                key={model.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <ModelCard model={model} onLearnMore={handleLearnMore} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Learn More Details Modal Dialog */}
      <AnimatePresence>
        {selectedModel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.modalOverlay}
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button 
                onClick={handleCloseModal} 
                className={styles.closeBtn}
                aria-label="Close details"
              >
                <FaTimes />
              </button>

              <div className={styles.modalGrid}>
                {/* Modal Left: Image */}
                <div className={styles.modalMedia}>
                  <img 
                    src={selectedModel.image} 
                    alt={selectedModel.name} 
                    className={styles.modalImage}
                  />
                  <div className={styles.modalMediaOverlay} />
                  <div className={styles.modalBadge}>{selectedModel.category}</div>
                </div>

                {/* Modal Right: Technical specs & highlights */}
                <div className={styles.modalInfo}>
                  <div className={styles.modalHeader}>
                    <h3 className={styles.modalTitle}>{selectedModel.name}</h3>
                    <p className={styles.modalTagline}>{selectedModel.tagline}</p>
                  </div>

                  <p className={styles.modalDesc}>
                    Every detail of the {selectedModel.name} is engineered to maximize stability, performance, and luxurious ease. Blending track engineering with road comfort, it represents the absolute peak of the {selectedModel.category} segment.
                  </p>

                  <div className={styles.modalStats}>
                    <h4 className={styles.statsTitle}>Technical Specifications</h4>
                    <div className={styles.statsList}>
                      <div className={styles.statRow}>
                        <span className={styles.statLabel}>
                          <FaBolt className={styles.statIcon} /> Horsepower
                        </span>
                        <span className={styles.statVal}>{selectedModel.horsepower} hp</span>
                      </div>
                      <div className={styles.statRow}>
                        <span className={styles.statLabel}>
                          <FaTachometerAlt className={styles.statIcon} /> Top Speed
                        </span>
                        <span className={styles.statVal}>{selectedModel.topSpeed} km/h</span>
                      </div>
                      <div className={styles.statRow}>
                        <span className={styles.statLabel}>
                          <FaHourglassHalf className={styles.statIcon} /> Acceleration (0–100)
                        </span>
                        <span className={styles.statVal}>{selectedModel.acceleration} seconds</span>
                      </div>
                      <div className={styles.statRow}>
                        <span className={styles.statLabel}>
                          <FaDollarSign className={styles.statIcon} /> Starting MSRP
                        </span>
                        <span className={styles.statVal}>
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                            maximumFractionDigits: 0,
                          }).format(selectedModel.price)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className={styles.modalActions}>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        handleCloseModal();
                        // Scroll to contact form
                        const element = document.getElementById('contact');
                        if (element) {
                          const offset = 80;
                          window.scrollTo({
                            top: element.getBoundingClientRect().top + window.pageYOffset - offset,
                            behavior: 'smooth',
                          });
                        }
                      }}
                      className={styles.modalCtaBtn}
                    >
                      <FaPhoneAlt /> Book Consultation
                    </a>
                    <button 
                      onClick={handleCloseModal}
                      className={styles.modalCancelBtn}
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
