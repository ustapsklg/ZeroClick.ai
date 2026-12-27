import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import './CTASection.css';

export default function CTASection() {
  return (
    <section className="cta-section">
      <motion.div 
        className="cta-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="cta-bg-glow"></div>
        
        <h2 className="cta-title gradient-text">
          Yapay Zeka Ajanlarımız Sizin İçin Çalışsın
        </h2>
        
        <p className="cta-subtitle">
          Bu optimizasyonları manuel yapmak yerine, yapay zeka ajanlarımızın her şeyi otonom çözmesini ve sizi <strong>ilk sıraya taşımasını</strong> ister misiniz?
        </p>
        
        <div className="cta-price-box">
          <span className="cta-price-amount">$199</span>
          <span className="cta-price-period">/ay'dan başlayan fiyatlarla</span>
        </div>
        
        <motion.a 
          href="#fiyatlandirma" 
          className="cta-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Rocket size={20} />
          Managed GEO'yu Keşfet
        </motion.a>
      </motion.div>
    </section>
  );
}
