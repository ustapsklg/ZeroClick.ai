import { motion } from 'framer-motion';
import { MessageCircle, Mail, Globe } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <motion.div 
        className="footer-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="footer-brand">
          <a href="#" className="logo">
            <span className="logo-zero">Zero</span>
            <span className="logo-click">Click</span>
            <span className="logo-ai">.ai</span>
          </a>
          <p>
            Yapay zeka çağında görünmez olmayın. Markanızın yapay zeka motorlarındaki konumunu analiz edin, optimize edin ve rakiplerinizin önüne geçin.
          </p>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Social">
              <MessageCircle size={18} />
            </a>
            <a href="#" className="social-link" aria-label="Contact">
              <Mail size={18} />
            </a>
            <a href="#" className="social-link" aria-label="Website">
              <Globe size={18} />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Ürün</h4>
          <ul className="footer-links">
            <li><a href="#analiz">Görünürlük Analizi</a></li>
            <li><a href="#ozellikler">Özellikler</a></li>
            <li><a href="#fiyatlandirma">Fiyatlandırma</a></li>
            <li><a href="#">API</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Şirket</h4>
          <ul className="footer-links">
            <li><a href="#">Hakkında</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Kariyer</a></li>
            <li><a href="#">İletişim</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Yasal</h4>
          <ul className="footer-links">
            <li><a href="#">Gizlilik Politikası</a></li>
            <li><a href="#">Kullanım Şartları</a></li>
            <li><a href="#">KVKK Metni</a></li>
            <li><a href="#">Çerez Politikası</a></li>
          </ul>
        </div>
      </motion.div>

      <div className="footer-bottom">
        <p>© {currentYear} ZeroClick.ai — Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}
