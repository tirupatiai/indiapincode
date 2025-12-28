
import { GoogleGenAI, Type } from "@google/genai";
import { PincodeInfo } from "../types";

const PINCODE_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      pincode: { type: Type.STRING, description: "6-digit Indian Pincode" },
      officeName: { type: Type.STRING, description: "Name of the Post Office" },
      officeType: { type: Type.STRING, description: "Type of PO (e.g., HO, SO, BO, GPO)" },
      deliveryStatus: { type: Type.STRING, description: "Delivery or Non-Delivery" },
      district: { type: Type.STRING, description: "District name" },
      state: { type: Type.STRING, description: "State or Union Territory name" },
      region: { type: Type.STRING, description: "Postal region" },
      division: { type: Type.STRING, description: "Postal division" },
      taluk: { type: Type.STRING, description: "Taluk/Tehsil name" },
    },
    required: ["pincode", "officeName", "district", "state", "taluk"],
  },
};

export async function fetchPincodeData(query: string): Promise<PincodeInfo[]> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for Indian postal details for: "${query}". Provide a comprehensive list of all matching or relevant post offices in India.`,
      config: {
        systemInstruction: "You are a professional Indian Postal Directory API. Return accurate and current pincode information. If a specific locality is mentioned, find all post offices associated with it. Output MUST be valid JSON matching the schema.",
        responseMimeType: "application/json",
        responseSchema: PINCODE_SCHEMA,
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as PincodeInfo[];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
}

export async function fetchStates(): Promise<string[]> {
  // Static list for the directory for better performance
  return [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
    "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", 
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", 
    "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", 
    "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", 
    "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", 
    "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ].sort();
}
