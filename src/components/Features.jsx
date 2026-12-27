import { motion } from 'framer-motion';
import { Brain, Route, Swords, Activity, Code, Bot } from 'lucide-react';
import './Features.css';

const features = [
  {
    title: 'Çoklu AI Motor Analizi',
    description: 'ChatGPT, Gemini, Perplexity ve daha fazla yapay zeka motorunda markanızın görünürlüğünü tek panelden takip edin.',
    icon: Brain,
    color: '#3b82f6', // blue
    alpha: 'rgba(59, 130, 246, 0.1)'
  },
  {
    title: 'GEO Optimizasyon Yol Haritası',
    description: 'Yapay zeka motorlarının ilk tercihi olmak için adım adım Generative Engine Optimization stratejisi.',
    icon: Route,
    color: '#a855f7', // purple
    alpha: 'rgba(168, 85, 247, 0.1)'
  },
  {
    title: 'Rakip Kıyaslama',
    description: 'Rakiplerinizin AI motorlarındaki baskınlık seviyesini ölçün ve stratejik aksiyonlar alın.',
    icon: Swords,
    color: '#22d3ee', // cyan
    alpha: 'rgba(34, 211, 238, 0.1)'
  },
  {
    title: 'Gerçek Zamanlı İzleme',
    description: 'Markanızın yapay zeka cevaplarındaki konumunu 7/24 izleyin ve değişiklikleri anlık görün.',
    icon: Activity,
    color: '#f59e0b', // amber
    alpha: 'rgba(245, 158, 11, 0.1)'
  },
  {
    title: 'Yapılandırılmış Veri Rehberi',
    description: 'Schema.org markup önerileri ile web sitenizin yapay zeka motorları tarafından daha iyi anlaşılmasını sağlayın.',
    icon: Code,
    color: '#22c55e', // green
    alpha: 'rgba(34, 197, 94, 0.1)'
  },
  {
    title: 'Otonom AI Ajanları',
    description: 'Managed GEO paketleri ile yapay zeka ajanlarımız sizin için 7/24 optimizasyon yapsın.',
    icon: Bot,
    color: '#ec4899', // pink
    alpha: 'rgba(236, 72, 153, 0.1)'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Features() {
  return (
    <section id="ozellikler" className="features-section">
      <div className="features-header">
        <motion.h2 
          className="features-title gradient-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          Neden ZeroClick.ai?
        </motion.h2>
        <motion.p 
          className="features-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
        >
          Sıfır tıklama çağında görünmez olmayın. Yapay zeka cevaplarında markanızı öne çıkaracak tüm araçlar burada.
        </motion.p>
      </div>

      <motion.div 
        className="features-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {features.map((feature, index) => (
          <motion.div 
            key={index} 
            className="feature-card"
            variants={itemVariants}
            style={{
              '--feature-color': feature.color,
              '--feature-color-alpha': feature.alpha
            }}
          >
            <div className="feature-icon-wrapper">
              <feature.icon size={28} />
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
