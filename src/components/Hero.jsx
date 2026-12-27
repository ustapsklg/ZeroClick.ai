import { motion } from 'framer-motion';
import { Zap, Play, BarChart3, Shield, Lock, ChevronDown, Sparkles } from 'lucide-react';
import Hero3D from './Hero3D';
import './Hero.css';

export default function Hero() {
  const titleText = "AI Motorlarında Görünürlüğünüzü Analiz Edin".split(" ");

  const scrollToAnalysis = (e) => {
    e.preventDefault();
    document.getElementById('analiz')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      {/* Arka Plan Efektleri & Büyük Dönen 3D Kuantum Çekirdeği */}
      <div className="hero-background">
        <div className="grid-overlay"></div>
        <motion.div 
          className="orb orb-blue"
          animate={{ 
            x: [0, 50, -20, 0], 
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="orb orb-purple"
          animate={{ 
            x: [0, -40, 30, 0], 
            y: [0, 40, -10, 0],
            scale: [1, 0.8, 1.1, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="orb orb-cyan"
          animate={{ 
            x: [0, 30, -30, 0], 
            y: [0, 30, -30, 0],
            scale: [1, 1.2, 0.9, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Büyük Arka Plan 3D Objesi */}
        <Hero3D />
      </div>

      {/* Ön Plan: Merkezlenmiş Tipografi ve Eylemler */}
      <div className="hero-content">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Sparkles size={14} className="badge-icon" />
          <span>2026 GEO & ZERO-CLICK RADAR</span>
        </motion.div>

        <h1 className="hero-title">
          {titleText.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ display: "inline-block", marginRight: "0.25em" }}
              className={word.includes("Görünürlüğünüzü") ? "gradient-text" : ""}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Arama motorları evriliyor. Yapay zeka cevap motorlarında rakiplerinize karşı <strong>ses payınızı (Share of Voice)</strong> ölçün, analiz edin ve GEO skorunuzu optimize edin.
        </motion.p>

        <motion.div 
          className="hero-cta-group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <a href="#analiz" className="btn btn-primary" onClick={scrollToAnalysis}>
            <Zap size={20} />
            Ücretsiz Analiz Başlat
          </a>
          <a href="#ozellikler" className="btn btn-secondary">
            <Play size={20} />
            Nasıl Çalışır?
          </a>
        </motion.div>

        <motion.div 
          className="trust-badges"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="trust-badge">
            <BarChart3 size={18} />
            <span>2,500+ Marka Analizi</span>
          </div>
          <div className="trust-badge">
            <Shield size={18} />
            <span>99.9% Doğruluk</span>
          </div>
          <div className="trust-badge">
            <Lock size={18} />
            <span>KVKK Uyumlu</span>
          </div>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
