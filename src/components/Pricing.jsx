import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import './Pricing.css';

const plans = [
  {
    name: 'Starter',
    price: '$199',
    desc: 'Küçük işletmeler ve startup\'lar için temel görünürlük analizi.',
    color: '#3b82f6',
    popular: false,
    features: [
      'Aylık AI Görünürlük Raporu',
      'Schema.org Kurulumu',
      '3 Anahtar Sorgu Takibi',
      'Temel İçerik Önerileri',
      'E-posta Destek'
    ],
    buttonText: 'Başla',
    buttonStyle: 'btn-ghost'
  },
  {
    name: 'Growth',
    price: '$499',
    desc: 'Büyüyen şirketler için kapsamlı optimizasyon ve otonom yönetim.',
    color: '#a855f7',
    popular: true,
    features: [
      "Starter'daki her şey",
      '10 Anahtar Sorgu Takibi',
      'Haftalık AI Monitöring',
      'Reddit/Forum Otorite İnşası',
      'Rakip Kıyaslama Raporu',
      'Öncelikli Destek'
    ],
    buttonText: 'Hemen Başla',
    buttonStyle: 'btn-filled'
  },
  {
    name: 'Enterprise',
    price: '$999',
    desc: 'Büyük markalar için özel strateji ve sınırsız izleme kapasitesi.',
    color: '#22d3ee',
    popular: false,
    features: [
      "Growth'taki her şey",
      'Sınırsız Sorgu Takibi',
      'Günlük AI Monitöring',
      'Özel GEO Strateji Danışmanı',
      'API Erişimi & White-Label',
      'Özel Slack Kanalı'
    ],
    buttonText: 'İletişime Geç',
    buttonStyle: 'btn-ghost'
  }
];

export default function Pricing() {
  return (
    <section id="fiyatlandirma" className="pricing-section">
      <div className="pricing-header">
        <motion.h2 
          className="pricing-title gradient-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Managed GEO Paketleri
        </motion.h2>
        <motion.p 
          className="pricing-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Yapay zeka ajanlarımız markanızı AI motorlarının 1 numaralı tercihi yapsın.
        </motion.p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, index) => (
          <motion.div 
            key={plan.name}
            className={`pricing-card ${plan.popular ? 'popular' : ''}`}
            style={{ '--accent-color': plan.color }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.2 }}
          >
            {plan.popular && (
              <div className="popular-badge">
                <Sparkles size={14} />
                En Popüler
              </div>
            )}
            
            <div className="pricing-tier">{plan.name}</div>
            <div className="pricing-price">
              {plan.price}
              <span className="pricing-period">/ay</span>
            </div>
            <div className="pricing-desc">{plan.desc}</div>
            
            <ul className="pricing-features">
              {plan.features.map((feature, i) => (
                <li key={i} className="pricing-feature">
                  <Check size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <a href="#" className={`pricing-btn ${plan.buttonStyle}`}>
              {plan.buttonText}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
