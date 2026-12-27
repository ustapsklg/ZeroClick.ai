import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Map, Briefcase, ChevronDown, Calculator } from 'lucide-react';
import './ReportTabs.css';

// Markdown parser helper since we don't have a library installed yet
// This handles basic h3, h4, lists, strong, and simple tables
function renderMarkdown(text) {
  if (!text) return '';
  
  let html = text
    .replace(/### (.*)/g, '<h3>$1</h3>')
    .replace(/#### (.*)/g, '<h4>$1</h4>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>');

  // Simple lists
  html = html.replace(/^- (.*)/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

  // Fix newlines outside of tags
  html = html.replace(/\n\n/g, '</p><p>');
  html = '<p>' + html + '</p>';
  html = html.replace(/<p><\/p>/g, '');
  html = html.replace(/<p><ul>/g, '<ul>').replace(/<\/ul><\/p>/g, '</ul>');
  html = html.replace(/<p><h3>/g, '<h3>').replace(/<\/h3><\/p>/g, '</h3>');
  html = html.replace(/<p><h4>/g, '<h4>').replace(/<\/h4><\/p>/g, '</h4>');

  return { __html: html };
}

export default function ReportTabs({ sections, brandName, scores }) {
  const [activeTab, setActiveTab] = useState('pazar');
  const [formulaOpen, setFormulaOpen] = useState(false);

  const tabs = [
    { id: 'pazar', label: 'Pazar Durumu', icon: BarChart3, content: sections.pazar },
    { id: 'geo', label: 'GEO Yol Haritası', icon: Map, content: sections.geo },
    { id: 'ticari', label: 'Ticari Dönüşüm', icon: Briefcase, content: sections.ticari },
  ];

  const currentTab = tabs.find(t => t.id === activeTab);
  const Icon = currentTab.icon;

  return (
    <div className="report-tabs">
      <div className="tab-list">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="tab-indicator"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="tab-content"
        >
          <div className="content-header">
            <Icon size={32} />
            <h3>{currentTab.label} — {brandName}</h3>
          </div>

          {currentTab.content ? (
            <div 
              className="markdown-body"
              dangerouslySetInnerHTML={renderMarkdown(currentTab.content)}
            />
          ) : (
            <p>Bu bölüm için rapor oluşturulamadı.</p>
          )}

          {activeTab === 'pazar' && scores && (
            <div className="expander">
              <div 
                className="expander-header"
                onClick={() => setFormulaOpen(!formulaOpen)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calculator size={18} />
                  <span>Skor Formülü Detayı</span>
                </div>
                <motion.div
                  animate={{ rotate: formulaOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={18} />
                </motion.div>
              </div>
              
              <AnimatePresence>
                {formulaOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="expander-content">
                      <div className="markdown-body" style={{ paddingBottom: '16px' }}>
                        <table>
                          <thead>
                            <tr>
                              <th>Parametre</th>
                              <th>Değer</th>
                              <th>Ağırlık</th>
                              <th>Katkı</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>Atıf Gücü</td>
                              <td>{scores.atif_gucu}</td>
                              <td>× 0.50</td>
                              <td>{(scores.atif_gucu * 0.5).toFixed(1)}</td>
                            </tr>
                            <tr>
                              <td>Duyarlılık Skoru</td>
                              <td>{scores.duyarlilik_skoru}</td>
                              <td>× 0.30</td>
                              <td>{(scores.duyarlilik_skoru * 0.3).toFixed(1)}</td>
                            </tr>
                            <tr>
                              <td>100 − Rakip Baskınlığı</td>
                              <td>{100 - scores.rakip_baskinligi}</td>
                              <td>× 0.20</td>
                              <td>{((100 - scores.rakip_baskinligi) * 0.2).toFixed(1)}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
