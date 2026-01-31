import { GoogleGenAI } from "@google/genai";
import { Book } from "../types";

const apiKey = process.env.API_KEY;

// We use a singleton instance for the client
let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    if (!apiKey) {
      throw new Error("API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const searchBooks = async (query: string): Promise<Book[]> => {
  if (!query.trim()) return [];

  const ai = getAiClient();

  // Prompt engineering to act as a search bridge
  const prompt = `
    You are an expert digital librarian.
    The user is searching for: "${query}".
    
    Your task:
    1. Search for public domain books, textbooks, or documents matching this query specifically on "Internet Archive" (archive.org) and "Project Gutenberg" (gutenberg.org).
    2. Use the Google Search tool to find actual, direct pages for these resources.
    3. Return a raw JSON array of book objects. 
    4. Do NOT use Markdown formatting (no \`\`\`json blocks). Just return the raw JSON string.
    5. Each object must have:
       - "title": string
       - "author": string
       - "year": string (approximate is fine, or "N/A")
       - "description": string (short summary, max 20 words)
       - "source": strictly either "Internet Archive" or "Project Gutenberg"
       - "url": string (The direct link to the book's details page on the respective site)
       - "coverUrl": string (URL to a cover image if found, otherwise null)
       - "format": array of strings (e.g., ["PDF", "EPUB", "Kindle"])

    Limit results to the top 6-8 most relevant high-quality matches.
    Ensure the URLs are valid links to archive.org or gutenberg.org.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // We avoid strict responseSchema here because it sometimes conflicts with Search Tool output flexibility,
        // instead we rely on the prompt to enforce JSON structure which Gemini 3 is very good at.
        temperature: 0.3,
      },
    });

    const text = response.text || "";
    
    // Clean up potential markdown formatting just in case
    const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

    try {
      const books: any[] = JSON.parse(jsonString);
      
      // Validate and map to our type to be safe
      return books.map((item, index) => ({
        id: `book-${index}-${Date.now()}`,
        title: item.title || "Unknown Title",
        author: item.author || "Unknown Author",
        year: item.year || "N/A",
        description: item.description || "No description available.",
        source: item.source === "Project Gutenberg" ? "Project Gutenberg" : "Internet Archive",
        url: item.url || "#",
        coverUrl: item.coverUrl || null,
        format: Array.isArray(item.format) ? item.format : ["PDF", "EPUB"]
      }));
    } catch (parseError) {
      console.error("Failed to parse Gemini response as JSON:", text);
      throw new Error("Could not format search results. Please try again.");
    }

  } catch (error) {
    console.error("Gemini Search Error:", error);
    throw error;
  }
};
