import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { testimonials } from '../../data/siteData';
import styles from './Testimonials.module.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  return (
    <section id="testimonials" className={`section ${styles.testimonialsSection}`}>
      <div className="container container--narrow">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <span className="section-label">Reviews</span>
          <h2 className="section-title">THE OWNER PERSPECTIVE</h2>
          <p className="section-subtitle">
            Do not take our word for it. Hear from those who live the Porsche experience every day.
          </p>
        </div>

        {/* Swiper Slider Wrapper */}
        <div className={styles.sliderWrapper}>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true, el: `.${styles.customPagination}` }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className={styles.swiperContainer}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className={styles.testimonialCard}>
                  {/* Quote Icon decorative */}
                  <div className={styles.quoteIconWrapper}>
                    <FaQuoteLeft className={styles.quoteIcon} />
                  </div>

                  {/* Quote Content */}
                  <blockquote className={styles.quoteText}>
                    "{t.quote}"
                  </blockquote>

                  {/* Rating */}
                  <div className={styles.ratingStars}>
                    {[...Array(t.rating)].map((_, i) => (
                      <FaStar key={i} className={styles.starIcon} />
                    ))}
                  </div>

                  {/* User Profile */}
                  <div className={styles.profileMeta}>
                    <img 
                      src={t.avatar} 
                      alt={t.name} 
                      className={styles.avatarImg}
                      loading="lazy"
                    />
                    <div className={styles.profileInfo}>
                      <span className={styles.profileName}>{t.name}</span>
                      <span className={styles.profileRole}>{t.role}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom swiper bullet pagination */}
          <div className={styles.customPagination} />
        </div>
      </div>
    </section>
  );
}
