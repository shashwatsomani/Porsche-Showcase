import { motion } from 'framer-motion';
import { FaLaptopCode, FaCompass, FaMusic, FaShieldAlt, FaChargingStation } from 'react-icons/fa';
import { technologyData } from '../../data/siteData';
import styles from './Technology.module.css';

// Map icon component to tech card IDs
const getIcon = (id) => {
  switch (id) {
    case 'digital-cockpit':
      return <FaLaptopCode />;
    case 'driving-assistance':
      return <FaCompass />;
    case 'infotainment':
      return <FaMusic />;
    case 'safety':
      return <FaShieldAlt />;
    case 'electric-innovation':
      return <FaChargingStation />;
    default:
      return <FaLaptopCode />;
  }
};

export default function Technology() {
  return (
    <section id="technology" className={`section ${styles.techSection}`}>
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Innovation</span>
          <h2 className="section-title">INTELLIGENT TECHNOLOGY</h2>
          <p className="section-subtitle">
            A digital ecosystem developed for performance. Every subsystem is fine-tuned to connect you instantly to your Porsche.
          </p>
        </div>

        {/* Tech Grid */}
        <div className={styles.grid}>
          {technologyData.map((tech, idx) => (
            <motion.div
              key={tech.id}
              className={styles.glassCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Card Static Content */}
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>{getIcon(tech.id)}</div>
                <h3 className={styles.cardTitle}>{tech.title}</h3>
              </div>
              <p className={styles.cardDesc}>{tech.description}</p>

              {/* Reveal Overlay on Hover */}
              <div className={styles.slideOverlay}>
                <div className={styles.overlayHeader}>
                  <div className={styles.iconWrapperSmall}>{getIcon(tech.id)}</div>
                  <h4 className={styles.overlayTitle}>Technical Focus</h4>
                </div>
                <p className={styles.overlayDetail}>{tech.detail}</p>
                <span className={styles.overlayBadge}>Porsche System</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
