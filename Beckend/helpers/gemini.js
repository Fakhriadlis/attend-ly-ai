'use strict';
const { GoogleGenAI } = require('@google/genai')

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

/**
 * Fungsi untuk menganalisis cerita/feedback harian karyawan
 * @param {string} feedbackText - Teks daily feedback dari karyawan
 */

async function analyzeDailyFeedback(feedbackText){
    try{
        const promptText = `
      Kamu adalah asisten HRD profesional. Analisis teks laporan harian karyawan berikut:
      "${feedbackText}"

      Berikan respons dalam format JSON dengan struktur persis seperti ini:
      {
        "sentiment": "Positif / Netral / Stres / Butuh Bantuan",
        "summary": "Ringkasan 1-2 kalimat tentang apa yang dikerjakan hari ini",
        "keyHighlight": "Poin utama atau kendala yang perlu diperhatikan oleh HRD"
      }
      
      Catatan: Berikan HANYA JSON tanpa format markdown seperti \`\`\`json.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: promptText,
    })
    const resultText = response.text.trim()

    const cleanedJson = resultText.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(cleanedJson)
    }catch(error){
        console.error("Error Gemini Analysis:", error);

        return {
            sentiment: "Tidak Ternalisis",
            summary: feedbackText,
            keyHighlight: "Gagal memproses analisis AI"
        }
    }
}

module.exports = analyzeDailyFeedback