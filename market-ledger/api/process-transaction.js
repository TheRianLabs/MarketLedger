import { GoogleGenAI } from "@google/genai";

async function generateWithRetry(ai, request) {
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await ai.models.generateContent(request);

        } catch (error) {
            const isTemporaryError = [429, 500, 502, 503, 504]
                .includes(error.status);

            if (!isTemporaryError || attempt === maxAttempts) {
                throw error;
            }

            console.log(`Gemini attempt ${attempt} failed. Retrying...`);

            await new Promise(resolve =>
                setTimeout(resolve, attempt * 2000)
            );
        }
    }
}

export default async function handler(req, res) {
    const allowedOrigin = "http://localhost:5173";

    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const { transactionText } = req.body;

        if (
            typeof transactionText !== "string" ||
            !transactionText.trim() ||
            transactionText.length > 1000
        ) {
            return res.status(400).json({
                error: "Enter a valid transaction description (maximum 1000 characters)."
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: "Gemini API key is not configured."
            });
        }

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const today = new Date().toISOString().split("T")[0];

        const response = await generateWithRetry(ai, {
            model: "gemini-3.5-flash-lite",

            contents: `
                You are a bookkeeping assistant for small market vendors.

                Extract all transactions from the user's statement.

                Rules:
                - Use "Sale" for completed sales.
                - Use "Expense" for business expenses.
                - Use "Debt" when a customer owes the vendor money.
                - Never invent amounts.
                - Extract multiple transactions separately.
                - Ignore unrelated statements.
                - Use today's date (${today}) when no date is specified.
                - Use YYYY-MM-DD for dates.
                - Use an empty string for customer when no customer is mentioned.
                - Amounts must be positive numbers in Nigerian Naira.
                
                User statement: ${transactionText}
            `,

            config: {
                responseMimeType: "application/json",

                responseJsonSchema: {
                    type: "object",
                    properties: {
                        transactions: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    type: {
                                        type: "string",
                                        enum: ["Sale", "Expense", "Debt"]
                                    },
                                    description: {
                                        type: "string"
                                    },
                                    amount: {
                                        type: "number"
                                    },
                                    date: {
                                        type: "string"
                                    },
                                    customer: {
                                        type: "string"
                                    }
                                },
                                required: [
                                    "type",
                                    "description",
                                    "amount",
                                    "date",
                                    "customer"
                                ]
                            }
                        }
                    },
                    required: ["transactions"]
                }
            }
        });

        const result = JSON.parse(response.text);

        if (
            !Array.isArray(result.transactions) ||
            result.transactions.length === 0 ||
            result.transactions.length > 10
        ) {
            return res.status(422).json({
                error: "No valid transactions could be extracted. Please provide more details."
            });
        }

        const validTypes = ["Sale", "Expense", "Debt"];

        const validTransactions = result.transactions.every((item) =>
            validTypes.includes(item.type) &&
            typeof item.description === "string" &&
            item.description.trim().length > 0 &&
            typeof item.amount === "number" &&
            Number.isFinite(item.amount) &&
            item.amount > 0 &&
            typeof item.date === "string" &&
            /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
            typeof item.customer === "string"
        );

        if (!validTransactions) {
            return res.status(422).json({
                error: "The AI returned invalid transaction data."
            });
        }

        return res.status(200).json(result);

    } catch (error) {
        console.error("Transaction processing error:", error);

        return res.status(500).json({
            error: "Unable to process transactions. Please try again."
        });
    }
}
