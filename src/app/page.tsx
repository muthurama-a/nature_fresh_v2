import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Truck, Globe, Handshake, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <main>
      <Header activePage="home" />

      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: 'url("/images/hero.png")' }}>
        <div className={styles.heroOverlay}></div>
        <div className="container">
          <div className={`${styles.heroContent} animate-fade-up`}>
            <span className={styles.heroTagline}>Excellence in Exportation</span>
            <h1 className={styles.heroTitle}>Premium Seafood <span>Exporters</span></h1>
            <p className={styles.heroDesc}>
              Delivering high-quality seafood products globally with trust and reliability. Bridging the gap between ocean bounty and premium global markets.
            </p>
            <div className={styles.heroActions}>
              <Link href="/contact"><button className="btn btn-white">ASK FOR QUOTE</button></Link>
              <Link href="/products"><button className="btn btn-outline">EXPLORE PRODUCTS</button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Section */}
      <section className="section">
        <div className={`container ${styles.sourcingGrid}`}>
          <div className={`${styles.sourcingImageWrapper} animate-fade-up delay-100`}>
            <Image 
              src="/images/factory.png" 
              alt="Seafood Processing Facility" 
              width={600} 
              height={500} 
              className={styles.productImage}
              style={{ objectFit: 'cover', height: '100%' }}
            />
            <div className={styles.trustedBage}>
              <div className={styles.trustedText}>Trusted by 500+<br/>Global Distributors</div>
            </div>
          </div>
          <div className="animate-fade-up delay-200">
            <h2 className={styles.sectionTitle}>Sustainable Sourcing, Global Standards</h2>
            <p className={styles.sourcingDesc}>
              Nature Fresh Foods started with a vision to provide the world's finest seafood with uncompromising quality. Our state-of-the-art cold-chain infrastructure ensures that the freshness of the ocean is preserved from the moment of catch to delivery.
            </p>
            <div className={styles.featuresGrid}>
              <div className={styles.featureItem}>
                <CheckCircle2 size={28} className={styles.featureIcon} />
                <h4 className={styles.featureTitle}>Eco-Certified</h4>
                <p className={styles.featureDesc}>Committed to marine sustainability and ocean health.</p>
              </div>
              <div className={styles.featureItem}>
                <CheckCircle2 size={28} className={styles.featureIcon} />
                <h4 className={styles.featureTitle}>HACCP Approved</h4>
                <p className={styles.featureDesc}>Rigorous quality control at every processing stage.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section section-light">
        <div className="container">
          <div className={styles.portfolioHeader}>
            <div>
              <span className={styles.sectionPretitle}>OUR PORTFOLIO</span>
              <h2 className={styles.sectionTitle} style={{ marginBottom: 0 }}>Product Categories</h2>
            </div>
            <Link href="/products" className={styles.viewAllLink}>View Full Catalog &rarr;</Link>
          </div>
          
          <div className={styles.portfolioGrid}>
            <div className={`${styles.productCard} animate-fade-up delay-100`}>
              <Image 
                src="https://images.unsplash.com/photo-1599058917233-33230f252601?auto=format&fit=crop&q=80&w=800" 
                alt="Fin Fish" 
                width={400} 
                height={250} 
                className={styles.productImage} 
                unoptimized={true}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className={styles.productContent}>
                <h3 className={styles.productTitle}>Premium Fin Fish</h3>
                <p className={styles.productDesc}>Sourcing world-class Tuna, Spanish Mackerel, and Red Snapper from sustainable fisheries.</p>
                <Link href="/contact" className={styles.btnFull}><button className={`btn btn-primary ${styles.btnFull}`}>Ask for Quote &rarr;</button></Link>
              </div>
            </div>
            
            <div className={`${styles.productCard} animate-fade-up delay-200`}>
              <Image 
                src="https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&q=80&w=800" 
                alt="Crustaceans" 
                width={400} 
                height={250} 
                className={styles.productImage} 
                unoptimized={true}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className={styles.productContent}>
                <h3 className={styles.productTitle}>Elite Crustaceans</h3>
                <p className={styles.productDesc}>Grade-A Black Tiger Shrimp and Blue Swimmer Crab processed in flash-freeze facilities.</p>
                <Link href="/contact" className={styles.btnFull}><button className={`btn btn-primary ${styles.btnFull}`}>Ask for Quote &rarr;</button></Link>
              </div>
            </div>
            
            <div className={`${styles.productCard} animate-fade-up delay-300`}>
              <Image 
                src="https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&q=80&w=800" 
                alt="Cephalopods" 
                width={400} 
                height={250} 
                className={styles.productImage} 
                unoptimized={true}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className={styles.productContent}>
                <h3 className={styles.productTitle}>Global Cephalopods</h3>
                <p className={styles.productDesc}>Premium Cuttlefish and Squid available in various custom cuts and bulk packaging.</p>
                <Link href="/contact" className={styles.btnFull}><button className={`btn btn-primary ${styles.btnFull}`}>Ask for Quote &rarr;</button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footprint Section */}
      <section className="section">
        <div className={`container ${styles.footprintGrid}`}>
          <div className={`${styles.mapWrapper} animate-fade-up delay-100`}>
            <Image src="/images/world-map.png" alt="Global Footprint Map" width={500} height={400} />
          </div>
          <div className="animate-fade-up delay-200">
            <span className={styles.sectionPretitle}>GLOBAL FOOTPRINT</span>
            <h2 className={styles.sectionTitle}>Scale Without Boundaries.</h2>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <h3>40+</h3>
                <p>COUNTRIES SERVED</p>
              </div>
              <div className={styles.statItem}>
                <h3>15k</h3>
                <p>TONS EXPORTED / YR</p>
              </div>
              <div className={styles.statItem}>
                <h3>25+</h3>
                <p>YEARS OF EXPERTISE</p>
              </div>
              <div className={styles.statItem}>
                <h3>100%</h3>
                <p>COLD CHAIN INTEGRITY</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantage Section */}
      <section className="section section-light">
        <div className="container">
          <div className={styles.advantageWrapper}>
            <span className={styles.sectionPretitle}>OUR ADVANTAGE</span>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 0 }}>Why Global Leaders Partner With Us</h2>
          </div>
          <div className={styles.advantageGrid}>
            <div className={`${styles.advantageCard} animate-fade-up delay-100`}>
              <div className={styles.advIconWrapper}>
                <ShieldCheck size={24} />
              </div>
              <h4 className={styles.advTitle}>Quality Assurance</h4>
              <p className={styles.advDesc}>Three-tier inspection process for every batch, meeting MSC and BAP protocols.</p>
            </div>
            
            <div className={`${styles.advantageCard} animate-fade-up delay-200`}>
              <div className={styles.advIconWrapper}>
                <Truck size={24} />
              </div>
              <h4 className={styles.advTitle}>Reliable Logistics</h4>
              <p className={styles.advDesc}>Advanced real-time tracking and seamless temperature-controlled shipping lanes.</p>
            </div>
            
            <div className={`${styles.advantageCard} animate-fade-up delay-300`}>
              <div className={styles.advIconWrapper}>
                <Globe size={24} />
              </div>
              <h4 className={styles.advTitle}>Global Compliance</h4>
              <p className={styles.advDesc}>Adhering to international food safety protocols across six continents.</p>
            </div>
            
            <div className={`${styles.advantageCard} animate-fade-up delay-400`}>
              <div className={styles.advIconWrapper}>
                <Handshake size={24} />
              </div>
              <h4 className={styles.advTitle}>Strategic Partnership</h4>
              <p className={styles.advDesc}>We don't just supply, we bridge the gap with custom sourcing solutions.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
