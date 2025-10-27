
import { GoogleGenAI, Type } from "@google/genai";
import { Angle } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        angles: {
            type: Type.ARRAY,
            description: "An array of 5 distinct marketing angles.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: {
                        type: Type.STRING,
                        description: "A catchy, short title for the marketing angle (e.g., 'The Escape Artist')."
                    },
                    description: {
                        type: Type.STRING,
                        description: "A brief paragraph explaining the emotional hook or core concept of the angle."
                    }
                },
                required: ["title", "description"]
            }
        }
    },
    required: ["angles"]
};

export async function generateMarketingAngles(productDescription: string): Promise<Angle[]> {
    try {
        const prompt = `
            Analyze the following product and generate exactly 5 distinct and creative marketing angles.
            For each angle, provide a catchy title and a brief description explaining the emotional hook or core concept.

            Product: "${productDescription}"

            Focus on a variety of powerful emotional hooks:
            1.  Aspiration & Status: How does this make the user a better version of themselves?
            2.  Security & Peace of Mind: How does this product eliminate a common fear or anxiety?
            3.  Convenience & Time-Saving: How does this product simplify a complex task and give back time?
            4.  Joy & Novelty: What is the pure delight or fun in using this product?
            5.  Exclusivity & FOMO: Why is this a limited opportunity or a way to join an exclusive club?

            Return the response in JSON format according to the provided schema.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonText = response.text.trim();
        const parsedData = JSON.parse(jsonText);
        
        if (parsedData && Array.isArray(parsedData.angles)) {
            return parsedData.angles;
        } else {
            throw new Error("Invalid data structure received from API.");
        }
    } catch (error) {
        console.error("Error generating marketing angles:", error);
        let errorMessage = "An unknown error occurred while generating angles.";
        if (error instanceof Error) {
            errorMessage = `Failed to generate angles: ${error.message}. Please check your product description and try again.`;
        }
        throw new Error(errorMessage);
    }
}
