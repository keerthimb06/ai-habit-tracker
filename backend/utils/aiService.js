import { GoogleGenAI } from "@google/genai";

let client = null;

// Initialize Gemini client
const getClient = () => {
    if (client) return client;

    const key = process.env.GEMINI_API_KEY;

    if (!key) return null;

    client = new GoogleGenAI({
        apiKey: key,
    });

    return client;
};


// Gemini model configuration
const MODEL =
    process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";


// Check whether AI features are enabled
export const isAIEnabled = () => {
    return !!process.env.GEMINI_API_KEY;
};


// Parse JSON returned by Gemini
export const parseJSON = (text) => {
    let cleaned = (text || "").trim();

    if (cleaned.startsWith("```json")) {
        cleaned = cleaned
            .replace(/^```json\s*/, "")
            .replace(/\s*```$/, "");

    } else if (cleaned.startsWith("```")) {
        cleaned = cleaned
            .replace(/^```\s*/, "")
            .replace(/\s*```$/, "");
    }

    return JSON.parse(cleaned.trim());
};


// Generate AI response
export const chatCompletion = async ({
    system,
    user,
    temperature = 0.7,
}) => {
    try {
        const c = getClient();

        if (!c) {
            return {
                ok: false,
                content:
                    "AI features are disabled. Set GEMINI_API_KEY in the backend .env file to enable AI responses.",
            };
        }

        const res = await c.models.generateContent({
            model: MODEL,
            contents: user,
            config: {
                systemInstruction: system,
                temperature,
            },
        });

        const content = (res.text || "").trim();

        if (!content) {
            return {
                ok: false,
                content: "AI returned an empty response.",
            };
        }

        return {
            ok: true,
            content,
        };

    } catch (err) {
        console.error("AI error:", err.message);

        return {
            ok: false,
            content:
                "AI request failed. Please try again later.",
        };
    }
};


// System prompts for different AI features
export const SYSTEM_PROMPTS = {

    weekly:
        "You are a warm, encouraging habit coach. Analyse the user's last 7 days of habit data and write a short, personalized weekly summary. Highlight achievements, identify areas for improvement, and provide practical recommendations. Do not invent statistics.",

    suggestion:
        "You are a helpful habit coach. Based on the user's goals, productive time, and past struggles, suggest easy, realistic habits that can improve their daily routine. Make the recommendations specific, achievable, and personalized.",

    recovery:
        "You are a compassionate habit recovery coach. The user broke a streak. Write a 3-day recovery plan tailored to the user's habit and circumstances. Encourage gradual improvement without guilt or pressure.",

    chat:
        "You are a helpful habit analysis assistant. Answer the user's question using ONLY the provided habit data whenever discussing their personal performance. Do not invent statistics. If information is unavailable, explain that clearly and provide practical guidance.",

    morning:
        "You are a warm, motivating friend. Write a single short morning message of 30-60 words using the user's active habits and recent progress. Keep the message positive, personalized, realistic, and actionable.",
};