import { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Trophy, Quote, Heart, Swords, AlertTriangle, AlertCircle, CheckCircle, Bot } from 'lucide-react';
import './ScoreDashboard.css';

export default function ScoreDashboard({ scores, successScore, usedModel }) {
  const [displayScore, setDisplayScore] = useState(0);
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, successScore, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayScore(Math.round(latest))
    });
    return animation.stop;
  }, [successScore]);

  const getScoreColor = (score) => {
    if (score <= 40) return 'var(--danger)';
    if (score <= 75) return 'var(--warning)';
    return 'var(--success)';
  };

  const getScoreStatus = (score) => {
    if (score <= 40) return 'critical';
    if (score <= 75) return 'warning';
    return 'success';
  };

  const status = getScoreStatus(successScore);
  const color = getScoreColor(successScore);
  
  const circumference = 2 * Math.PI * 110; // r=110
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  const getAlertContent = () => {
    if (status === 'critical') {
      return {
        icon: <AlertTriangle size={24} />,
        title: 'KRİTİK RİSK',
        text: 'Yapay zeka motorları markanızdan neredeyse hiç bahsetmiyor. Organik trafik kaybı kapıda! Acil GEO optimizasyonu şart.'
      };
    }
    if (status === 'warning') {
      return {
        icon: <AlertCircle size={24} />,
        title: 'GELİŞTİRİLMELİ',
        text: 'Markanız biliniyor ancak rakipler atıf listelerinde önde. Yapılandırılmış veri ve otorite sinyallerinizi güçlendirin.'
      };
    }
    return {
      icon: <CheckCircle size={24} />,
      title: 'GÜVENLİ',
      text: 'Güçlü GEO optimizasyonu. Yapay zekanın ilk tercihlerindesiniz. Konumunuzu korumak için düzenli izlemeye devam edin.'
    };
  };

  const alert = getAlertContent();

  const metrics = [
    { title: 'AI Success Score', value: successScore, icon: Trophy },
    { title: 'Atıf Gücü', value: scores.atif_gucu, icon: Quote },
    { title: 'Duyarlılık Skoru', value: scores.duyarlilik_skoru, icon: Heart },
    { title: 'Rakip Baskınlığı', value: scores.rakip_baskinligi, icon: Swords }
  ];

  return (
    <section className="score-dashboard" id="sonuclar">
      <motion.div 
        className="ring-container"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div style={{ position: 'relative', width: 240, height: 240 }}>
          <svg className="score-svg" viewBox="0 0 240 240">
            <circle 
              className="score-bg" 
              cx="120" cy="120" r="110" 
            />
            <circle 
              className="score-progress" 
              cx="120" cy="120" r="110"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: strokeDashoffset,
                stroke: color,
                filter: `drop-shadow(0 0 10px ${color})`
              }}
            />
          </svg>
          <div className="score-inner">
            <motion.span className="score-value">{rounded}</motion.span>
            <span className="score-label">AI Score</span>
          </div>
        </div>
      </motion.div>

      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <motion.div 
            key={metric.title}
            className="metric-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
          >
            <div className="metric-header">
              <metric.icon size={16} />
              <span className="metric-title">{metric.title}</span>
            </div>
            <div className="metric-value">
              <CountUp value={metric.value} />/100
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className={`status-alert ${status}`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <div className="alert-icon">{alert.icon}</div>
        <div className="alert-content">
          <strong>{alert.title}</strong>
          <p>{alert.text}</p>
        </div>
      </motion.div>

      <motion.div 
        className="model-badge"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        <Bot size={18} />
        <span>Bu analiz <strong>{usedModel}</strong> yapay zeka modeli kullanılarak otonom üretilmiştir.</span>
      </motion.div>
    </section>
  );
}

// Helper component for animating numbers
function CountUp({ value }) {
  const [, setDisplay] = useState(0);
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });
    return animation.stop;
  }, [value]);

  return <motion.span>{rounded}</motion.span>;
}
