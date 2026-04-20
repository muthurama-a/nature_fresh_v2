import Image from 'next/image';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './contact.module.css';

export default function ContactPage() {
  return (
    <main>
      <Header activePage="contact" />

      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
            
            {/* Left Column: Contact Info */}
            <div className={`${styles.contactInfo} animate-fade-up`}>
              <span className={styles.preTitle}>NATURE FRESH FOODS</span>
              <h1 className={styles.title}>Get in touch with our team</h1>
              
              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <span className={styles.infoLabel}>EMAIL INQUIRY</span>
                    <div className={styles.infoValue}>sales@naturefreshfoods.in</div>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className={styles.infoLabel}>DIRECT SUPPORT</span>
                    <div className={styles.infoValue}>+91 22 4567 8901</div>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <span className={styles.infoLabel}>HEAD QUARTERS</span>
                    <div className={styles.infoValue}>
                      Marine Plaza, Floor 8,<br />
                      Nariman Point, Mumbai 400021
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.mapImage}>
                <Image 
                  src="/map.png" 
                  alt="Our Location" 
                  width={500} 
                  height={300} 
                  style={{ objectFit: 'cover', width: '100%' }}
                />
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className={`${styles.contactForm} animate-fade-up delay-100`}>
              <div className={styles.formCard}>
                <form>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>FULL NAME</label>
                      <input type="text" className={styles.input} placeholder="John Doe" />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>EMAIL ADDRESS</label>
                      <input type="email" className={styles.input} placeholder="john@company.com" />
                    </div>
                    <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                      <label className={styles.label}>MESSAGE</label>
                      <textarea 
                        className={styles.textarea} 
                        placeholder="Tell us about your logistics or product requirements..."
                      ></textarea>
                    </div>
                  </div>
                  <button type="submit" className={styles.submitBtn}>
                    Submit Inquiry <Send size={18} />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
