import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaTachometerAlt, FaBolt, FaHourglassHalf } from 'react-icons/fa';
import styles from './ModelCard.module.css';

export default function ModelCard({ model, onLearnMore }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Relative mouse position from card center
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Map to angles (max tilt 8 degrees)
    const tiltX = -(y / (rect.height / 2)) * 8;
    const tiltY = (x / (rect.width / 2)) * 8;
    
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Formatting price
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(model.price);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className={`${styles.card} ${isHovered ? styles.cardHovered : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* Gloss reflection glare */}
      <div 
        className={styles.glare}
        style={{
          background: isHovered 
            ? `radial-gradient(circle at ${(tilt.y + 8) * 6}% ${(8 - tilt.x) * 6}%, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 60%)`
            : 'none'
        }}
      />

      {/* Model Category Badge */}
      <span className={styles.categoryBadge}>{model.category}</span>

      {/* Car Image Wrapper */}
      <div className={styles.imageWrapper}>
        <img 
          src={model.image} 
          alt={model.name} 
          className={styles.carImage} 
          loading="lazy"
        />
        <div className={styles.imageOverlay} />
      </div>

      {/* Content */}
      <div className={styles.cardContent}>
        <div className={styles.headerInfo}>
          <h3 className={styles.modelName}>{model.name}</h3>
          <p className={styles.tagline}>{model.tagline}</p>
        </div>

        {/* Dynamic Spec Specs Grid */}
        <div className={styles.specsGrid}>
          <div className={styles.specItem}>
            <FaBolt className={styles.specIcon} />
            <div className={styles.specMeta}>
              <span className={styles.specValue}>{model.horsepower} hp</span>
              <span className={styles.specLabel}>Power</span>
            </div>
          </div>
          
          <div className={styles.specItem}>
            <FaTachometerAlt className={styles.specIcon} />
            <div className={styles.specMeta}>
              <span className={styles.specValue}>{model.topSpeed} km/h</span>
              <span className={styles.specLabel}>Top Speed</span>
            </div>
          </div>

          <div className={styles.specItem}>
            <FaHourglassHalf className={styles.specIcon} />
            <div className={styles.specMeta}>
              <span className={styles.specValue}>{model.acceleration}s</span>
              <span className={styles.specLabel}>0–100 km/h</span>
            </div>
          </div>
        </div>

        {/* Footer info: Price & CTA */}
        <div className={styles.cardFooter}>
          <div className={styles.priceContainer}>
            <span className={styles.priceLabel}>Starting at</span>
            <span className={styles.priceValue}>{formattedPrice}</span>
          </div>
          <button 
            onClick={() => onLearnMore(model)} 
            className={styles.learnMoreBtn}
            aria-label={`Learn more about ${model.name}`}
          >
            Learn More
          </button>
        </div>
      </div>
    </motion.div>
  );
}
