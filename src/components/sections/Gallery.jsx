import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExpand } from 'react-icons/fa';
import { galleryImages } from '../../data/siteData';
import Lightbox from '../common/Lightbox';
import styles from './Gallery.module.css';

const galleryFilters = [
  { label: 'All Media', value: 'all' },
  { label: 'Exterior', value: 'Exterior' },
  { label: 'Interior', value: 'Interior' },
  { label: 'Details', value: 'Details' },
];

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filtering gallery images
  const filteredImages = galleryImages.filter((img) => {
    if (selectedFilter === 'all') return true;
    return img.category === selectedFilter;
  });

  const handleOpenLightbox = (imgId) => {
    // Find index of clicked image in the current filtered list
    const idx = filteredImages.findIndex((item) => item.id === imgId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => {
      if (prev === 0) return filteredImages.length - 1;
      return prev - 1;
    });
  };

  const handleNext = () => {
    setLightboxIndex((prev) => {
      if (prev === filteredImages.length - 1) return 0;
      return prev + 1;
    });
  };

  return (
    <section id="gallery" className={`section ${styles.gallerySection}`}>
      <div className="container container--wide">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Media</span>
          <h2 className="section-title">VISUAL GALLERY</h2>
          <p className="section-subtitle">
            Capturing the pure lines, motion dynamics, and cockpit textures of the Porsche fleet.
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filterContainer}>
          {galleryFilters.map((filter) => (
            <button
              key={filter.value}
              className={`${styles.filterBtn} ${selectedFilter === filter.value ? styles.filterActive : ''}`}
              onClick={() => setSelectedFilter(filter.value)}
            >
              {filter.label}
              {selectedFilter === filter.value && (
                <motion.span
                  layoutId="activeGalleryFilter"
                  className={styles.activeFilterBg}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid */}
        <motion.div layout className={styles.galleryGrid}>
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={styles.gridItem}
                onClick={() => handleOpenLightbox(img.id)}
              >
                <div className={styles.imageCard}>
                  <img src={img.url} alt={img.title} className={styles.image} loading="lazy" />
                  {/* Hover Overlay */}
                  <div className={styles.hoverOverlay}>
                    <FaExpand className={styles.expandIcon} />
                    <span className={styles.imgTitle}>{img.title}</span>
                    <span className={styles.imgCategory}>{img.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filteredImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
