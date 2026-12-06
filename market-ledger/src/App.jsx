import { useState, useEffect } from "react";
import sampleTransactions from "./data/sampleData";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./Pages/Dashboard";
import AIAssistant from "./Pages/AIAssistant";
import Transactions from "./Pages/Transactions";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("marketledger-transactions");

    return savedTransactions
        ? JSON.parse(savedTransactions)
        : sampleTransactions;
  });
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    localStorage.setItem(
        "marketledger-transactions",
        JSON.stringify(transactions)
    );
  }, [transactions]);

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

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50">
            <Sidebar onNavigate={setActivePage} />

            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Header />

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
                        <h2>Settings Page</h2>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;