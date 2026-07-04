import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaClock, FaCheckCircle } from 'react-icons/fa';
import { models } from '../../data/models';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    model: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for field as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      // Reset form fields
      setFormData({ name: '', email: '', model: '', message: '' });
    }
  };

  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Connect</span>
          <h2 className="section-title">REQUEST A CONSULTATION</h2>
          <p className="section-subtitle">
            Configure your bespoke commission or arrange a private track consultation at our Experience Centers.
          </p>
        </div>

        {/* Split Grid */}
        <div className={styles.splitGrid}>
          
          {/* Left Column: Coordinates & Dark Map */}
          <div className={styles.infoCol}>
            <div className={styles.coordinatesCard}>
              <h3 className={styles.cardTitle}>Showroom Coordinates</h3>
              
              <ul className={styles.infoList}>
                <li className={styles.infoItem}>
                  <FaMapMarkerAlt className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>Porsche Experience Center</span>
                    <span className={styles.infoValue}>One Porsche Drive, Atlanta, GA 30354</span>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <FaPhoneAlt className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>Private Concierge</span>
                    <span className={styles.infoValue}>1-800-PORSCHE (Ext. 911)</span>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <FaEnvelope className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>Digital Inquiries</span>
                    <span className={styles.infoValue}>concierge@porsche-showcase.com</span>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <FaClock className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>Private Showings</span>
                    <span className={styles.infoValue}>Mon – Sat: 9:00 AM – 6:00 PM</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Dark Styled Map Placeholder */}
            <div className={styles.mapPlaceholder}>
              <div className={styles.mapGridLines} />
              <div className={styles.mapRadarCircle} />
              <div className={styles.mapMarker}>
                <div className={styles.markerRadar} />
                <div className={styles.markerDot} />
                <div className={styles.markerTooltip}>Porsche Experience Center</div>
              </div>
              <span className={styles.mapCredits}>GPS Coordinates: 33.6471° N, 84.4297° W</span>
            </div>
          </div>

          {/* Right Column: Luxury Form */}
          <div className={styles.formCol}>
            <div className={styles.formCard}>
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="contact-form"
                    onSubmit={handleSubmit} 
                    className={styles.contactForm}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Full Name */}
                    <div className={styles.inputGroup}>
                      <label htmlFor="name" className={styles.label}>Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder="Ferdinand Porsche"
                      />
                      {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className={styles.inputGroup}>
                      <label htmlFor="email" className={styles.label}>Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                        placeholder="ferdinand@porsche-dna.com"
                      />
                      {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                    </div>

                    {/* Model Selector */}
                    <div className={styles.inputGroup}>
                      <label htmlFor="model" className={styles.label}>Model of Interest (Optional)</label>
                      <select
                        id="model"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        className={styles.select}
                      >
                        <option value="">Select a model</option>
                        {models.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name} ({m.horsepower} hp)
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className={styles.inputGroup}>
                      <label htmlFor="message" className={styles.label}>Consultation Requirements</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                        placeholder="Detail your request, e.g., custom carbon stitching config or private track scheduling..."
                      />
                      {errors.message && <span className={styles.errorText}>{errors.message}</span>}
                    </div>

                    {/* Submit */}
                    <button type="submit" className={styles.submitBtn}>
                      Send Request
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success-card"
                    className={styles.successContainer}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                  >
                    <FaCheckCircle className={styles.successIcon} />
                    <h3 className={styles.successTitle}>REQUEST RECEIVED</h3>
                    <p className={styles.successText}>
                      Thank you for your interest. A Porsche Private Concierge consultant has registered your file and will call you within 24 hours to coordinate your showing.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className={styles.resetBtn}
                    >
                      Submit Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
