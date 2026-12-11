import { useState, useRef } from "react";
import { formatCurrency } from "../utils/currency";
import { Mic } from "lucide-react";

function AIAssistant({
    onAddTransaction,
    currency,
    exchangeRates
}) {
    const [transactionText, setTransactionText] = useState("");
    const [extractedTransactions, setExtractedTransactions] = useState([]);
    const [isListening, setIsListening] = useState(false);
    const [voiceError, setVoiceError] = useState("");

    const errorTimer = useRef(null);

    async function handleProcessTransactions() {
        try {
            const response = await fetch("https://market-ledger-kappa.vercel.app/api/process-transaction", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    transactionText,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong");
            }

            setExtractedTransactions(data.transactions);

        } catch (error) {
            console.error(error);
        }
    }

    function showVoiceError(message) {
    setVoiceError(message);

    clearTimeout(errorTimer.current);

    errorTimer.current = setTimeout(() => {
        setVoiceError("");
    }, 5000);
}

    function handleVoiceInput() {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            showVoiceError("Your browser doesn't support voice input. Please use Google Chrome.");
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            setIsListening(true);
            setVoiceError("");
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;

            setTransactionText((prev) =>
                prev ? `${prev} ${transcript}` : transcript
            );
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);

            if (event.error === "network") {
                showVoiceError(
                    "Your browser doesn't support voice input. Please use Google Chrome."
                );
            } else if (event.error === "not-allowed") {
                showVoiceError(
                    "Microphone access denied. Please allow microphone permission."
                );
            } else {
                showVoiceError("Voice recognition failed. Please try again.");
            }
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    }

    function handleSaveTransactions() {
        extractedTransactions.forEach((transaction) => {
            onAddTransaction(transaction);
        });

        setExtractedTransactions([]);
        setTransactionText("");
    }

    function handleDeleteExtractedTransaction(index) {
        setExtractedTransactions((prev) =>
            prev.filter((_, i) => i !== index)
        );
    }

    return (
        <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-gray-900">
                AI Assistant
            </h2>

            <p className="text-gray-500 mt-2">
                Describe your business transactions in everyday language.
            </p>

            <div className="bg-white border border-gray-200 rounded-xl p-6 mt-8">
                <label className="block font-medium mb-3">
                    What happened in your business today?
                </label>

                <textarea
                    value={transactionText}
                    onChange={(e) => {
                        setTransactionText(e.target.value);
                        clearTimeout(errorTimer.current);
                        setVoiceError("");
                    }}
                    placeholder="Example: I sold 5 bags of rice for 75000 and spent 2000 on transportation."
                    className="w-full min-h-40 border border-gray-300 rounded-lg p-4 outline-none focus:ring-2 focus:ring-green-700"
                />

                <div className="flex flex-col sm:flex-row gap-3 mt-4">

                    <button
                        type="button"
                        onClick={handleVoiceInput}
                        disabled={isListening}
                        className="px-4 py-2 rounded-lg border border-green-800 text-green-800 hover:bg-green-50 disabled:opacity-50"
                    >
                        {isListening ? (
                            "Listening..."
                        ) : (
                            <span className="flex items-center gap-2">
                                <Mic size={18} />
                                Speak
                            </span>
                        )}
                    </button>           

                    <button
                        onClick={handleProcessTransactions}
                        disabled={!transactionText.trim()}
                        className="bg-green-800 text-white px-6 py-3 rounded-lg disabled:opacity-50"
                    >
                        Process Transactions
                    </button>
                </div>
                
                {voiceError && (
                    <p className="text-sm text-red-600 mt-2">
                        {voiceError}
                    </p>
                )}  
            </div>

            {extractedTransactions.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-6 mt-8">
                    <div className="flex justify-between items-center mb-5">
                        <h3 className="text-lg font-semibold">
                            Review Extracted Transactions
                        </h3>

                        <button
                            onClick={() => {
                                const confirmed = window.confirm(
                                    "Are you sure you want to delete all extracted transactions?"
                                );

                                if (confirmed) {
                                    setExtractedTransactions([]);
                                }
                            }}
                            className="text-sm text-red-600 hover:text-red-800"
                        >
                            Delete All
                        </button>
                    </div>

                    {extractedTransactions.map((transaction, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-lg p-4 mb-4"
                        >
                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center gap-3">
                                    <span className="font-medium">
                                        {transaction.type}
                                    </span>

                                    <span className="font-semibold text-green-800">
                                        {formatCurrency(transaction.amount, currency, exchangeRates)}
                                    </span>
                                </div>

                                <button
                                    onClick={() => handleDeleteExtractedTransaction(index)}
                                    className="text-red-600 hover:text-red-800 text-sm"
                                >
                                    Delete
                                </button>
                            </div>

                            <p className="text-gray-700">
                                {transaction.description}
                            </p>

                            <p className="text-sm text-gray-500 mt-2">
                                Date: {transaction.date}
                            </p>

                            {transaction.customer && (
                                <p className="text-sm text-gray-500">
                                    Customer: {transaction.customer}
                                </p>
                            )}
                        </div>
                    ))}
                    <button
                        onClick={handleSaveTransactions}
                        className="w-full bg-green-800 text-white py-3 rounded-lg font-medium hover:bg-green-900"
                    >
                        Confirm & Save Transactions
                    </button>
                </div>
            )}
        </div>
    );
}

export default AIAssistant;