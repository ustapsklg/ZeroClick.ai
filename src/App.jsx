import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AnalysisForm from './components/AnalysisForm'
import ScoreDashboard from './components/ScoreDashboard'
import ReportTabs from './components/ReportTabs'
import Features from './components/Features'
import Pricing from './components/Pricing'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import { runAnalysis } from './services/analysisService'
import './App.css'

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);
  const [currentBrand, setCurrentBrand] = useState('');

  // Awwwards-kalitesinde pürüzsüz momentum scroll (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let animationFrameId;
    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  const handleAnalysisSubmit = async (formData) => {
    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);
    setCurrentBrand(formData.brandName);

    try {
      // Small timeout to allow UI to scroll down to results section
      setTimeout(() => {
        document.getElementById('analiz-sonuclar')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

      const result = await runAnalysis(formData);
      setAnalysisResult(result);
      
      // Scroll to dashboard after result
      setTimeout(() => {
        document.getElementById('sonuclar')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    } catch (err) {
      setError(err.message || 'Analiz sırasında bir hata oluştu.');
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      <Navbar />
      
      <main>
        <Hero />
        
        <AnalysisForm 
          onSubmit={handleAnalysisSubmit} 
          isAnalyzing={isAnalyzing} 
        />
        
        <div id="analiz-sonuclar">
          {error && (
            <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px', color: '#ef4444', textAlign: 'center', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '12px' }}>
              <strong>API Hatası:</strong> {error}
            </div>
          )}

          {analysisResult && (
            <>
              <ScoreDashboard 
                scores={analysisResult.scores}
                successScore={analysisResult.successScore}
                usedModel={analysisResult.usedModel}
              />
              
              <ReportTabs 
                sections={analysisResult.sections}
                brandName={currentBrand}
                scores={analysisResult.scores}
              />
            </>
          )}
        </div>

        <Features />
        
        <Pricing />
        
        <CTASection />
      </main>

      <Footer />
    </>
  )
}

export default App
