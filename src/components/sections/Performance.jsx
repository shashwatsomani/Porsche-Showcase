import { motion } from 'framer-motion';
import AnimatedCounter from '../ui/AnimatedCounter';
import styles from './Performance.module.css';

const performanceStats = [
  { label: '0–100 km/h Acceleration', value: 2.8, unit: 's', percentage: 96, decimals: 1 },
  { label: 'Top Track Speed', value: 318, unit: ' km/h', percentage: 88, decimals: 0 },
  { label: 'Max Output Power', value: 502, unit: ' hp', percentage: 92, decimals: 0 },
  { label: 'Aerodynamic Downforce', value: 409, unit: ' kg', percentage: 85, decimals: 0 },
  { label: 'Lateral Acceleration (G)', value: 1.24, unit: ' g', percentage: 78, decimals: 2 },
];

export default function Performance() {
  return (
    <section id="performance" className={`section ${styles.performanceSection}`}>
      <div className={`container ${styles.perfContainer}`}>
        <div className={styles.splitLayout}>
          {/* Left Media Column */}
          <div className={styles.visualCol}>
            <div className={styles.mediaWrapper}>
              <img 
                src="https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=1200&q=80&auto=format&fit=crop" 
                alt="Porsche 911 GT3 RS Track Spec Close-up" 
                className={styles.perfImage}
                loading="lazy"
              />
              <div className={styles.overlay} />
            </div>
            
            {/* Tech details floating box */}
            <motion.div 
              className={styles.floatingSpecBox}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h4 className={styles.floatTitle}>GT3 RS Aerodynamics</h4>
              <p className={styles.floatDesc}>
                Featuring active wing mechanics, carbon fiber fender vents, and a dual hood radiator system delivering massive cooling.
              </p>
            </motion.div>
          </div>

          {/* Right Metrics Column */}
          <div className={styles.specsCol}>
            <div className={styles.header}>
              <span className="section-label">Engineering</span>
              <h2 className="section-title">PERFORMANCE METRICS</h2>
              <p className={styles.headerDesc}>
                Porsche cars push the physical boundaries of grip, downforce, and power. Every chassis is built to thrive on the racetrack.
              </p>
            </div>

            {/* Performance bars list */}
            <div className={styles.statsList}>
              {performanceStats.map((stat, idx) => (
                <div key={stat.label} className={styles.statContainer}>
                  <div className={styles.statInfo}>
                    <span className={styles.statLabel}>{stat.label}</span>
                    <span className={styles.statValue}>
                      {stat.value < 10 ? (
                        <AnimatedCounter value={stat.value} decimals={stat.decimals} />
                      ) : (
                        <AnimatedCounter value={stat.value} decimals={0} />
                      )}
                      {stat.unit}
                    </span>
                  </div>
                  
                  {/* Animated Meter Track */}
                  <div className={styles.meterTrack}>
                    <motion.div 
                      className={styles.meterFill}
                      initial={{ width: '0%' }}
                      whileInView={{ width: `${stat.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Engine highlights footer info */}
            <div className={styles.engineHighlights}>
              <div className={styles.engineCard}>
                <h4 className={styles.engineTitle}>Naturally Aspirated</h4>
                <p className={styles.engineText}>4.0L High-revving flat-six powerplant shouting to a 9,000 RPM redline.</p>
              </div>
              <div className={styles.engineCard}>
                <h4 className={styles.engineTitle}>Active PASM Dampers</h4>
                <p className={styles.engineText}>Rear-axle steering controls yaw to coordinate absolute corner stability.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
