import { motion } from 'framer-motion';
import { timelineMilestones } from '../../data/siteData';
import styles from './WhyPorsche.module.css';

export default function WhyPorsche() {
  return (
    <section id="heritage" className={`section ${styles.heritageSection}`}>
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Heritage</span>
          <h2 className="section-title">THE BLUEPRINT OF SPORTS CARS</h2>
          <p className="section-subtitle">
            A history forged in racing competition, lightweight structural engineering, and the persistent pursuit of driving pleasure.
          </p>
        </div>

        {/* Timeline Path */}
        <div className={styles.timelineContainer}>
          <div className={styles.timelineLine} />

          {timelineMilestones.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div 
                key={item.year} 
                className={`${styles.timelineItem} ${isLeft ? styles.itemLeft : styles.itemRight}`}
              >
                {/* Year display */}
                <div className={styles.yearCol}>
                  <motion.span 
                    className={styles.timelineYear}
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 0.15 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                  >
                    {item.year}
                  </motion.span>
                </div>

                {/* Node circle */}
                <div className={styles.timelineNode}>
                  <motion.div 
                    className={styles.nodeCircle}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                  />
                </div>

                {/* Milestone text info box */}
                <motion.div 
                  className={styles.timelineContent}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <span className={styles.yearLabel}>{item.year}</span>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <h4 className={styles.itemSubtitle}>{item.subtitle}</h4>
                  <p className={styles.itemDesc}>{item.description}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
