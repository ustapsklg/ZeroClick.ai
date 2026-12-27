/**
 * ZeroClick.ai — AI Analysis Service
 * Handles Gemini API calls with model fallback hierarchy
 */

// Model configurations by search level
const MODEL_CONFIG = {
  low: {
    label: 'Düşük Düzey Arama',
    models: ['gemini-2.5-flash-lite', 'gemini-3-flash'],
  },
  medium: {
    label: 'Orta Düzey Arama',
    models: ['gemma-4-26b-a4b-it', 'gemma-4-31b-it'],
  },
  high: {
    label: 'Yüksek Düzey Arama',
    models: ['gemini-3.1-pro', 'gemini-2.5-pro'],
  },
};

/**
 * Build the analysis prompt
 */
function buildPrompt(brand, query, comps, url) {
  return `Sen, dünyanın en iyi Generative Engine Optimization (GEO) analistisin.
Aşağıdaki marka için kapsamlı bir AI görünürlük analizi yap.

## Analiz Bilgileri
- **Marka:** ${brand}
- **Hedef Sorgu:** ${query}
- **Rakipler:** ${comps}
- **Web Sitesi:** ${url}

## Görevin
Bir kullanıcı "${query}" sorusunu ChatGPT, Gemini veya Perplexity gibi bir yapay zeka motoruna sorduğunda, **${brand}** markasının cevaplarda ne kadar görünür olduğunu analiz et.

## ZORUNLU SAYISAL ÇIKTI (İLK 3 SATIR)
Cevabının EN BAŞINA, aşağıdaki 3 değeri **tam sayı (integer)** olarak, belirttiğim formatta yaz:

ATIF_GUCU: [0 ile 100 arası tam sayı]
DUYARLILIK_SKORU: [0 ile 100 arası tam sayı]
RAKIP_BASKINLIGI: [0 ile 100 arası tam sayı]

**Açıklamalar:**
- **ATIF_GUCU:** Yapay zeka motorlarının bu marka/web sitesini doğrudan kaynak olarak atıflaması olasılığı.
- **DUYARLILIK_SKORU:** Yapay zeka motorlarının bu marka hakkındaki bilgi doğruluğu ve pozitif duyarlılığı.
- **RAKIP_BASKINLIGI:** Rakiplerin bu sorgu bağlamında yapay zeka çıktılarındaki toplam baskınlık seviyesi.

## DETAYLI ANALİZ RAPORU
Sayısal çıktıdan sonra aşağıdaki başlıklarda detaylı Markdown rapor yaz:

---

### 📊 PAZAR DURUMU & SİMÜLASYON

#### Yapay Zekanın Markayı Önerme/Önermeme Nedenleri
- ${brand} markasını, yapay zeka cevap motorları neden önerir veya neden önermez? En az 5 somut neden yaz.

#### Rakiplerin Share of Voice Baskınlığı
- ${comps} rakiplerinin her birinin, "${query}" sorgusunda tahmini Share of Voice yüzdesini tablo olarak ver.
- Hangi rakip neden daha baskın? Kaynak türleri bazında analiz et.

#### LLM Kaynak Havuzundaki Konum
- ${brand} markasının LLM'lerin eğitim verisi ve gerçek zamanlı tarama havuzundaki tahmini konumunu değerlendir.

---

### 🎯 GEO YOL HARİTASI

#### 1. Yapılandırılmış Veri (Schema.org) Önerileri
- Spesifik Schema.org markup türlerini listele. Her biri için JSON-LD örneği ver.

#### 2. LLM Bias Tetikleyici İçerik Revizyonları
- E-E-A-T sinyallerini güçlendirmek için 5 somut aksiyon maddesi yaz.

#### 3. Harici Platform Aksiyon Planı
- Reddit, Quora, Medium/LinkedIn için aksiyon planı.

---

### 💼 TİCARİ DÖNÜŞÜM — MANAGED GEO

#### Mevcut Durum Özeti
- 3 cümlelik yönetici özeti.

#### Manuel vs. Otonom Karşılaştırma

#### Managed GEO Paket Önerisi
- "Starter ($199/ay)", "Growth ($499/ay)" ve "Enterprise ($999/ay)"

---

CEVABININ TAMAMEN TÜRKÇE OLMASINI ve temiz Markdown formatında yazılmasını sağla.
Cevabın EN BAŞINDA 3 satır zorunlu sayısal çıktı olacak.`;
}

/**
 * Parse numeric scores from AI response
 */
function parseScores(text) {
  const patterns = {
    atif_gucu: /ATIF_GUCU\s*:\s*(\d+)/,
    duyarlilik_skoru: /DUYARLILIK_SKORU\s*:\s*(\d+)/,
    rakip_baskinligi: /RAKIP_BASKINLIGI\s*:\s*(\d+)/,
  };

  const scores = {};
  for (const [key, pattern] of Object.entries(patterns)) {
    const match = text.match(pattern);
    if (match) {
      scores[key] = Math.max(0, Math.min(100, parseInt(match[1], 10)));
    } else {
      scores[key] = 50; // safe default
    }
  }
  return scores;
}

/**
 * Calculate the AI Success Score
 */
function calcSuccessScore(scores) {
  return (
    scores.atif_gucu * 0.5 +
    scores.duyarlilik_skoru * 0.3 +
    (100 - scores.rakip_baskinligi) * 0.2
  );
}

/**
 * Extract report body (remove score lines)
 */
function extractReport(text) {
  const skipKeys = ['ATIF_GUCU', 'DUYARLILIK_SKORU', 'RAKIP_BASKINLIGI'];
  return text
    .split('\n')
    .filter((line) => !skipKeys.some((k) => line.trim().startsWith(k)))
    .join('\n')
    .trim();
}

/**
 * Split report into 3 tab sections
 */
function splitReportSections(report) {
  const sections = { pazar: '', geo: '', ticari: '' };

  const pazarMarkers = ['PAZAR DURUMU', 'Pazar Durumu', '📊'];
  const geoMarkers = ['GEO YOL HARİTASI', 'Geo Yol', '🎯'];
  const ticariMarkers = ['TİCARİ DÖNÜŞÜM', 'Ticari Dönüşüm', '💼'];

  const lines = report.split('\n');
  let pazarStart = -1, geoStart = -1, ticariStart = -1;

  for (let i = 0; i < lines.length; i++) {
    const upper = lines[i].toUpperCase();
    if (pazarStart === -1 && pazarMarkers.some((m) => upper.includes(m.toUpperCase()))) {
      pazarStart = i;
    } else if (geoStart === -1 && geoMarkers.some((m) => upper.includes(m.toUpperCase()))) {
      geoStart = i;
    } else if (ticariStart === -1 && ticariMarkers.some((m) => upper.includes(m.toUpperCase()))) {
      ticariStart = i;
    }
  }

  if (pazarStart !== -1 && geoStart !== -1) {
    sections.pazar = lines.slice(pazarStart, geoStart).join('\n').trim();
  } else if (pazarStart !== -1) {
    sections.pazar = lines.slice(pazarStart).join('\n').trim();
  }

  if (geoStart !== -1 && ticariStart !== -1) {
    sections.geo = lines.slice(geoStart, ticariStart).join('\n').trim();
  } else if (geoStart !== -1) {
    sections.geo = lines.slice(geoStart).join('\n').trim();
  }

  if (ticariStart !== -1) {
    sections.ticari = lines.slice(ticariStart).join('\n').trim();
  }

  // Fallback: split evenly
  if (!sections.pazar && !sections.geo && !sections.ticari) {
    const third = Math.floor(lines.length / 3);
    sections.pazar = lines.slice(0, third).join('\n').trim();
    sections.geo = lines.slice(third, 2 * third).join('\n').trim();
    sections.ticari = lines.slice(2 * third).join('\n').trim();
  }

  return sections;
}

/**
 * Run the AI analysis with model fallback
 */
export async function runAnalysis({ brandName, sectorQuery, competitors, websiteUrl, searchLevel }) {
  const { GoogleGenAI } = await import('@google/genai');
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('Geçerli bir Gemini API Anahtarı bulunamadı. Lütfen .env dosyanızı kontrol edin.');
  }

  const client = new GoogleGenAI({ apiKey });

  const config = MODEL_CONFIG[searchLevel] || MODEL_CONFIG.medium;
  const prompt = buildPrompt(
    brandName,
    sectorQuery,
    competitors || 'Belirtilmemiş',
    websiteUrl || 'Belirtilmemiş'
  );

  let response = null;
  let lastError = null;
  let usedModel = null;

  for (const modelName of config.models) {
    try {
      response = await client.models.generateContent({
        model: modelName,
        contents: prompt,
      });
      usedModel = modelName;
      break;
    } catch (e) {
      lastError = e;
      continue;
    }
  }

  if (!response) {
    throw lastError || new Error('Seviyedeki hiçbir model çalıştırılamadı.');
  }

  const rawText = response.text;
  const scores = parseScores(rawText);
  const successScore = Math.round(calcSuccessScore(scores));
  const reportBody = extractReport(rawText);
  const sections = splitReportSections(reportBody);

  return {
    scores,
    successScore,
    usedModel,
    sections,
    rawText,
  };
}
