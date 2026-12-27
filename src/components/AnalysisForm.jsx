import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Search, Swords, Globe, Zap, Gauge, Rocket, Key, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import './AnalysisForm.css';

const BETA_ACCESS_CODE = import.meta.env.VITE_BETA_ACCESS_CODE || '';

export default function AnalysisForm({ onSubmit, isAnalyzing }) {
  const [formData, setFormData] = useState({
    brandName: '',
    sectorQuery: '',
    competitors: '',
    websiteUrl: '',
    searchLevel: 'medium',
    accessCode: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const setLevel = (level) => {
    setFormData(prev => ({ ...prev, searchLevel: level }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.brandName && formData.sectorQuery && BETA_ACCESS_CODE && formData.accessCode === BETA_ACCESS_CODE) {
      onSubmit(formData);
    }
  };

  const isAccessCodeValid = BETA_ACCESS_CODE !== '' && formData.accessCode === BETA_ACCESS_CODE;
  const isFormValid = formData.brandName && formData.sectorQuery && isAccessCodeValid;

  return (
    <section id="analiz" className="analysis-section">
      <div className="section-header">
        <motion.h2 
          className="section-title gradient-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          AI Görünürlük Analizi
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Markanızın yapay zeka motorlarındaki görünürlüğünü test edin
        </motion.p>
      </div>

      <motion.div 
        className="analysis-form-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                <Building2 size={18} />
                Şirket / Marka Adı *
              </label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  name="brandName"
                  className="form-input" 
                  placeholder="Örn: Akdeniz Yazılım"
                  value={formData.brandName}
                  onChange={handleChange}
                  required
                  disabled={isAnalyzing}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <Search size={18} />
                Sektör / Hedef Arama Sorgusu *
              </label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  name="sectorQuery"
                  className="form-input" 
                  placeholder="Örn: Türkiye'deki en iyi bulut ERP"
                  value={formData.sectorQuery}
                  onChange={handleChange}
                  required
                  disabled={isAnalyzing}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <Swords size={18} />
                Rakipler (virgülle ayırın)
              </label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  name="competitors"
                  className="form-input" 
                  placeholder="Örn: Logo, Mikro, IFS, SAP"
                  value={formData.competitors}
                  onChange={handleChange}
                  disabled={isAnalyzing}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <Globe size={18} />
                Web Sitesi URL
              </label>
              <div className="input-wrapper">
                <input 
                  type="url" 
                  name="websiteUrl"
                  className="form-input" 
                  placeholder="Örn: https://akdenizyazilim.com"
                  value={formData.websiteUrl}
                  onChange={handleChange}
                  disabled={isAnalyzing}
                />
              </div>
            </div>
          </div>

          <div className="level-selector">
            <div className="level-title">Arama Derinliği Seçin</div>
            <div className="level-buttons">
              <button 
                type="button"
                className={`level-btn ${formData.searchLevel === 'low' ? 'active' : ''}`}
                onClick={() => setLevel('low')}
                disabled={isAnalyzing}
              >
                <Zap size={24} />
                <span>Düşük Düzey</span>
              </button>
              <button 
                type="button"
                className={`level-btn ${formData.searchLevel === 'medium' ? 'active' : ''}`}
                onClick={() => setLevel('medium')}
                disabled={isAnalyzing}
              >
                <Gauge size={24} />
                <span>Orta Düzey</span>
              </button>
              <button 
                type="button"
                className={`level-btn ${formData.searchLevel === 'high' ? 'active' : ''}`}
                onClick={() => setLevel('high')}
                disabled={isAnalyzing}
              >
                <Rocket size={24} />
                <span>Yüksek Düzey</span>
              </button>
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '32px' }}>
            <label className="form-label">
              <Key size={18} />
              Beta Erişim Kodu *
            </label>
            <div className="input-wrapper">
              <input 
                type="text" 
                name="accessCode"
                className="form-input" 
                placeholder="Örn: beta davet kodunuz"
                value={formData.accessCode}
                onChange={handleChange}
                required
                disabled={isAnalyzing}
              />
            </div>
            
            {formData.accessCode && !isAccessCodeValid && (
              <div className="access-warning">
                <AlertCircle size={16} />
                Lütfen geçerli bir Beta Erişim Kodu giriniz
              </div>
            )}
            
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Uygulamayı kullanabilmek için size verilen beta davet kodunu girmeniz gerekmektedir.
            </span>
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            disabled={!isFormValid || isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <Loader2 size={24} className="spinner" />
                Analiz Ediliyor... Lütfen bekleyin
              </>
            ) : (
              <>
                <Sparkles size={24} />
                AI Görünürlük Analizini Başlat
              </>
            )}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
