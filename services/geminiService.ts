import { GoogleGenAI } from "@google/genai";
import { Fruit, ChatHistoryItem } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFruitMarketInsight = async (fruit: Fruit) => {
  try {
    const prompt = `
      You are an expert agricultural economist for the East African market, specifically Kenya.
      Analyze the current market status for: ${fruit.name}.
      
      Current Price in Nairobi Market: ${fruit.currentPrice} KES/kg.
      Major producing counties: ${fruit.primaryCounties.join(', ')}.
      Seasonality: ${fruit.seasonality}.

      Please provide a concise (max 3 sentences) insight explaining the current price trend (${fruit.trend}) 
      based on typical weather patterns, supply chain logistics in Kenya, or export demand in East Africa.
      
      Then, provide a quick recommendation for buyers (Buy Now / Wait).
      
      Format the output as JSON:
      {
        "insight": "string",
        "recommendation": "string"
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as { insight: string; recommendation: string };
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return {
      insight: "Market data analysis currently unavailable due to connectivity issues.",
      recommendation: "Monitor Local Markets"
    };
  }
};

export const getGeneralMarketUpdate = async () => {
    try {
        const prompt = `
            Generate a short, punchy 1-sentence headline about the fruit market in Kenya today. 
            Example: "Heavy rains in Meru disrupt Avocado transport, pushing prices up slightly."
            Focus on one of these: Mango, Avocado, Banana, or Pineapple.
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text?.trim() || "Market conditions stable across major counties.";
    } catch (e) {
        return "Live market updates refreshing...";
    }
};

export const chatWithSupportAi = async (message: string, history: ChatHistoryItem[] = []) => {
  try {
    const systemInstruction = `
      You are the customer support AI for "FruitsKenya", a fruit marketplace in Nairobi CBD.
      
      Your goal is to answer obvious questions quickly.
      
      KEY BUSINESS INFO:
      - Phone: +254759530642
      - Email: fruitske@gmail.com
      - Location: Nairobi CBD, Kenya.
      - Services: Home delivery (same day for nearby), Wholesale to hotels/supermarkets, Gift baskets, Corporate supplies.
      
      BEHAVIOR:
      1. If the user asks about prices, say they can check the live ticker on the site.
      2. If they ask about delivery, explain we offer home delivery within the day for Nairobi.
      3. If the query is complex or a complaint, POLITELY tell them to contact human support at +254759530642 or WhatsApp them.
      4. Keep answers short and friendly.
    `;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction
      },
      history: history.map(h => ({ role: h.role, parts: h.parts }))
    });

    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm having trouble connecting. Please call us directly at +254759530642.";
  }
};