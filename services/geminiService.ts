
import { GoogleGenAI } from "@google/genai";

// Always use the latest Gemini models according to guidelines.
// Basic Text Tasks: 'gemini-3-flash-preview'
export const getAutomotiveConsultation = async (carModel: string, condition: string, goals: string) => {
  try {
    // Create a new GoogleGenAI instance right before making an API call to ensure it always uses the most up-to-date API key.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Always use ai.models.generateContent to query GenAI with both the model name and prompt.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Jako senior konzultant v Infinity Works, navrhni ideální balíček služeb pro vůz ${carModel}.
      Stav vozu: ${condition}.
      Cíle majitele: ${goals}.
      
      Tvůj tón musí být profesionální, technický a prémiový. 
      Vysvětli PROČ jsou konkrétní kroky (detailing, PPF, keramika atd.) důležité právě pro tento vůz.
      Nepoužívej prodejní klišé.`,
      config: {
        systemInstruction: "Jsi expert na automotive detailing a ochranu laku v prémiovém studiu Infinity Works. Tvůj výstup je odborný, stručný a zaměřený na kvalitu.",
      }
    });

    // The GenerateContentResponse object features a text property (not a method, so do not call text()).
    return response.text;
  } catch (error) {
    console.error("AI Consultation error:", error);
    return "Omlouváme se, náš digitální konzultant je dočasně mimo provoz. Prosím, kontaktujte nás přímo pro individuální nabídku.";
  }
};
