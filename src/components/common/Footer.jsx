import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaYoutube, FaTwitter, FaFacebookF, FaArrowRight } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Email address is required.');
      return;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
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
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {/* Main Grid */}
        <div className={styles.footerGrid}>
          {/* Brand Info */}
          <div className={styles.brandInfo}>
            <h2 className={styles.brandLogo}>PORSCHE</h2>
            <p className={styles.brandDesc}>
              Building high-performance sports cars and electrified driving experiences that stay true to our heritage since 1948.
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Facebook">
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linkGroup}>
            <h3 className={styles.groupTitle}>Models</h3>
            <ul className={styles.linkList}>
              <li><a href="#models" onClick={(e) => handleLinkClick(e, '#models')} className={styles.footerLink}>911 Carrera</a></li>
              <li><a href="#models" onClick={(e) => handleLinkClick(e, '#models')} className={styles.footerLink}>Taycan Turbo S</a></li>
              <li><a href="#models" onClick={(e) => handleLinkClick(e, '#models')} className={styles.footerLink}>GT3 RS Track</a></li>
              <li><a href="#models" onClick={(e) => handleLinkClick(e, '#models')} className={styles.footerLink}>Cayenne E-Hybrid</a></li>
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h3 className={styles.groupTitle}>Showcase</h3>
            <ul className={styles.linkList}>
              <li><a href="#performance" onClick={(e) => handleLinkClick(e, '#performance')} className={styles.footerLink}>Specs Sheet</a></li>
              <li><a href="#interior" onClick={(e) => handleLinkClick(e, '#interior')} className={styles.footerLink}>Cabin Luxury</a></li>
              <li><a href="#technology" onClick={(e) => handleLinkClick(e, '#technology')} className={styles.footerLink}>Innovations</a></li>
              <li><a href="#heritage" onClick={(e) => handleLinkClick(e, '#heritage')} className={styles.footerLink}>Our Timeline</a></li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className={styles.newsletterGroup}>
            <h3 className={styles.groupTitle}>Newsletter</h3>
            <p className={styles.newsletterDesc}>
              Receive exclusive racing announcements, customization drops, and design insights directly to your inbox.
            </p>
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={styles.subscribeSuccess}
              >
                <span>Thank you. You have subscribed to the newsletter.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
                <div className={styles.inputWrapper}>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.newsletterInput}
                  />
                  <button type="submit" className={styles.newsletterSubmit} aria-label="Subscribe">
                    <FaArrowRight />
                  </button>
                </div>
                {error && <span className={styles.errorMsg}>{error}</span>}
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <hr className={styles.footerDivider} />

        {/* Bottom footer */}
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Porsche Showcase. Built for portfolio presentation. All logos and images are trademarks of Dr. Ing. h.c. F. Porsche AG.
          </p>
          <div className={styles.legalLinks}>
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')}>Back to top</a>
            <span className={styles.divider}>|</span>
            <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Request Callback</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
