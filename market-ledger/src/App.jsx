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
                        />
                    )}

                    {activePage === "transactions" && (
                        <Transactions
                            transactions={transactions}
                            onDeleteTransaction={handleDeleteTransaction}
                            onEditTransaction={handleEditTransaction}
                        />
                    )}

                    {activePage === "ai" && (
                        <AIAssistant onAddTransaction={handleAddTransaction} />
                    )}

                    {activePage === "settings" && (
                        <Settings
                            transactions={transactions}
                            onDeleteTransaction={handleDeleteTransaction}
                            onRestoreTransactions={handleRestoreTransactions}
                            businessProfile={businessProfile}
                            setBusinessProfile={setBusinessProfile}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;