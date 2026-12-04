import { useState, useEffect } from "react";
import sampleTransactions from "./data/sampleData";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./Pages/Dashboard";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("marketledger-transactions");

    return savedTransactions
        ? JSON.parse(savedTransactions)
        : sampleTransactions;
  });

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

    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar />

            <main className="flex-1">
                <Header />

                <div className="p-8">
                  <Dashboard 
                    transactions={transactions}
                    onAddTransaction={handleAddTransaction}
                  />
              </div>
            </main>
        </div>
    );
}

export default App;