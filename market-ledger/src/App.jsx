import { useState, useEffect } from "react";
import sampleTransactions from "./data/sampleData";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./Pages/Dashboard";
import AIAssistant from "./Pages/AIAssistant";
import Transactions from "./Pages/Transactions";
import Settings from "./Pages/Settings";

function App() {
    const [transactions, setTransactions] = useState(() => {
        const savedTransactions = localStorage.getItem("marketledger-transactions");

        return savedTransactions
            ? JSON.parse(savedTransactions)
            : sampleTransactions;
    });
    const [businessProfile, setBusinessProfile] = useState(() => {
        const savedProfile = localStorage.getItem("marketLedgerBusinessProfile");

        return savedProfile
            ? JSON.parse(savedProfile)
            : {
                businessName: "",
                ownerName: "",
                phoneNumber: "",
                businessType: ""
            };
    });
    const [activePage, setActivePage] = useState(() => {
        return localStorage.getItem("activePage") || "dashboard";
    });
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [currency, setCurrency] = useState(() => {
        const savedPreferences = localStorage.getItem("marketLedgerPreferences");

        if (savedPreferences) {
            return JSON.parse(savedPreferences).currency || "NGN";
        }

        return "NGN";
    });
    const [exchangeRates, setExchangeRates] = useState({
        NGN: 1
    });
    const [dateFormat, setDateFormat] = useState(() => {
        const savedPreferences = localStorage.getItem("marketLedgerPreferences");

        if (savedPreferences) {
            return JSON.parse(savedPreferences).dateFormat || "DD/MM/YYYY";
        }

        return "DD/MM/YYYY";
    });

    useEffect(() => {
        async function fetchExchangeRates() {
            try {
                const response = await fetch(
                    "https://open.er-api.com/v6/latest/NGN"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch exchange rates.");
                }

                const data = await response.json();

                if (data.result !== "success") {
                    throw new Error("Exchange rate service unavailable.");
                }

                setExchangeRates(data.rates);
            } catch (error) {
                console.error("Exchange rate error:", error);
            }
        }

        fetchExchangeRates();
    }, []);

    useEffect(() => {
        localStorage.setItem(
            "marketledger-transactions",
            JSON.stringify(transactions)
        );
    }, [transactions]);

    useEffect(() => {
        localStorage.setItem("activePage", activePage);
    }, [activePage]);

    function handleAddTransaction(newTransaction) {
        setTransactions((prev) => [
            {
                id: crypto.randomUUID(),
                ...newTransaction
            },
            ...prev
        ]);
    }

    function handleDeleteTransaction(id) {
        setTransactions((prevTransactions) =>
            prevTransactions.filter(
                (transaction) => transaction.id !== id
            )
        );
    }

    function handleEditTransaction(id, updatedData) {
        setTransactions((prevTransactions) =>
            prevTransactions.map((transaction) =>
                transaction.id === id
                    ? { ...transaction, ...updatedData }
                    : transaction
            )
        );
    }

    function handleRestoreTransactions(backupTransactions) {
        setTransactions(backupTransactions);
    }

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50">
            <Sidebar 
                activePage={activePage}
                onNavigate={setActivePage} 
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
            />

            {isSidebarOpen && (
                <div
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                />
            )}

            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Header
                    isSidebarOpen={isSidebarOpen}
                    setIsSidebarOpen={setIsSidebarOpen}
                    businessProfile={businessProfile}
                />

                <div className="flex-1 overflow-y-auto p-8">

                    {activePage === "dashboard" && (
                        <Dashboard
                            transactions={transactions}
                            onAddTransaction={handleAddTransaction}
                            currency={currency}
                            exchangeRates={exchangeRates}
                            dateFormat={dateFormat}
                        />
                    )}

                    {activePage === "transactions" && (
                        <Transactions
                            transactions={transactions}
                            onDeleteTransaction={handleDeleteTransaction}
                            onEditTransaction={handleEditTransaction}
                            currency={currency}
                            exchangeRates={exchangeRates}
                            dateFormat={dateFormat}
                        />
                    )}

                    {activePage === "ai" && (
                        <AIAssistant 
                            onAddTransaction={handleAddTransaction} 
                            currency={currency}
                            exchangeRates={exchangeRates}
                        />
                    )}

                    {activePage === "settings" && (
                        <Settings
                            transactions={transactions}
                            onDeleteTransaction={handleDeleteTransaction}
                            onRestoreTransactions={handleRestoreTransactions}
                            businessProfile={businessProfile}
                            setBusinessProfile={setBusinessProfile}
                            currency={currency}
                            setCurrency={setCurrency}
                            dateFormat={dateFormat}
                            setDateFormat={setDateFormat}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;