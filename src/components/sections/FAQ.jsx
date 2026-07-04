import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { faqs } from '../../data/siteData';
import styles from './FAQ.module.css';

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className={`${styles.accordionItem} ${isOpen ? styles.itemOpen : ''}`}>
      {/* Header bar triggers toggle */}
      <button 
        className={styles.accordionHeader} 
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className={styles.questionText}>{faq.question}</span>
        <motion.div
          className={styles.arrowIconWrapper}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        >
          <FaChevronDown />
        </motion.div>
      </button>

      {/* Answer panel */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={styles.accordionBody}
          >
            <div className={styles.answerContent}>
              <p className={styles.answerText}>{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className={`section ${styles.faqSection}`}>
      <div className="container container--narrow">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Support</span>
          <h2 className="section-title">FREQUENTLY ASKED QUESTIONS</h2>
          <p className="section-subtitle">
            Get instant answers regarding charging infrastructure, customizing options, and heritage performance systems.
          </p>
        </div>

        {/* Accordion Wrapper */}
        <div className={styles.accordionWrapper}>
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              faq={faq}
              isOpen={openIndex === idx}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
