import { motion } from 'framer-motion';
import { interiorDetails } from '../../data/siteData';
import styles from './InteriorLuxury.module.css';

export default function InteriorLuxury() {
  return (
    <section id="interior" className={`section ${styles.interiorSection}`}>
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Aesthetics</span>
          <h2 className="section-title">THE COCKPIT EXPERIENCE</h2>
          <p className="section-subtitle">
            Where racing ergonomics meet luxury craftsmanship. Materials are selected, tailored, and fitted by hand in Stuttgart.
          </p>
        </div>

        {/* Alternating Layout Grid */}
        <div className={styles.rowsList}>
          {interiorDetails.map((detail, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={detail.id} 
                className={`${styles.row} ${isEven ? '' : styles.rowReverse}`}
              >
                {/* Media Item */}
                <motion.div 
                  className={styles.imageCol}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  <div className={styles.imageContainer}>
                    <img 
                      src={detail.image} 
                      alt={detail.title} 
                      className={styles.detailImage}
                      loading="lazy"
                    />
                    <div className={styles.imageOverlay} />
                  </div>
                </motion.div>

                {/* Text Item */}
                <motion.div 
                  className={styles.contentCol}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                >
                  <div className={styles.glassInfoCard}>
                    <span className={styles.stepNum}>0{idx + 1}</span>
                    <h3 className={styles.detailTitle}>{detail.title}</h3>
                    <p className={styles.detailText}>{detail.description}</p>
                    <div className={styles.decorLine} />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
