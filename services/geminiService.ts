
import { GoogleGenAI, Type } from '@google/genai';
import type { CategorizedTransaction, FinancialInsights } from '../types';
import { TransactionCategory } from '../types';

// Assume process.env.API_KEY is configured in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not configured in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const transactionResponseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      date: {
        type: Type.STRING,
        description: 'The date of the transaction in YYYY-MM-DD format. Infer from the description if possible, otherwise use an approximate date.',
      },
      description: {
        type: Type.STRING,
        description: 'A clean, concise description of the transaction.',
      },
      amount: {
        type: Type.NUMBER,
        description: 'The transaction amount as a positive number.',
      },
      type: {
        type: Type.STRING,
        enum: ['debit', 'credit'],
        description: 'The type of transaction. "debit" for expenses/money out, "credit" for income/money in.',
      },
      category: {
        type: Type.STRING,
        enum: Object.values(TransactionCategory),
        description: 'The most appropriate spending category for the transaction.',
      },
    },
    required: ['date', 'description', 'amount', 'type', 'category'],
  },
};

const insightsSchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "A brief, friendly, one-paragraph summary of the user's spending habits based on the transactions."
        },
        suggestions: {
            type: Type.ARRAY,
            description: "A list of 2-3 actionable and personalized suggestions for saving money or improving financial habits.",
            items: { type: Type.STRING }
        },
        positives: {
            type: Type.ARRAY,
            description: "A list of 1-2 positive comments or encouragements about the user's good financial habits.",
            items: { type: Type.STRING }
        }
    },
    required: ['summary', 'suggestions', 'positives']
};


export const categorizeTransactions = async (
  transactionsText: string
): Promise<CategorizedTransaction[]> => {
  const prompt = `
    Analyze the following list of transactions. For each transaction, extract the date, description, amount, and determine if it's a debit (expense) or credit (income).
    Then, assign the most relevant category from the provided list.
    Ensure the output is a valid JSON array matching the provided schema.
    
    Transaction List:
    ---
    ${transactionsText}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: transactionResponseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);
    
    if (!Array.isArray(parsedData)) {
      throw new Error("API did not return a valid array.");
    }

    // Basic validation to ensure the data shape is correct
    return parsedData.filter(item => 
        item.date && item.description && typeof item.amount === 'number' && item.type && item.category
    ) as CategorizedTransaction[];

  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error);
    throw new Error("Failed to categorize transactions with Gemini.");
  }
};


export const getFinancialInsights = async (transactions: CategorizedTransaction[]): Promise<FinancialInsights> => {
    const prompt = `
        You are a friendly and insightful financial assistant named GreenPay AI. 
        Analyze the following JSON data of a user's recent transactions. 
        Provide a concise summary of their spending, offer 2-3 actionable savings tips, and highlight 1-2 positive financial habits.
        Keep the tone encouraging, helpful, and easy to understand.
        Ensure the output is a valid JSON object matching the provided schema.

        Transactions:
        ---
        ${JSON.stringify(transactions, null, 2)}
        ---
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: insightsSchema,
            },
        });

        const jsonText = response.text.trim();
        const parsedData = JSON.parse(jsonText);

        return parsedData as FinancialInsights;
    } catch (error) {
        console.error("Error calling Gemini API for insights or parsing response:", error);
        throw new Error("Failed to generate financial insights with Gemini.");
    }
}
