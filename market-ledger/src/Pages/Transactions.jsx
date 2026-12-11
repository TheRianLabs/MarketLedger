import { useState } from "react";
import { formatCurrency } from "../utils/currency";
import { formatDate } from "../utils/date";

function Transactions({
    transactions,
    onDeleteTransaction,
    onEditTransaction,
    currency,
    exchangeRates,
    dateFormat
}) {
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [editingTransaction, setEditingTransaction] = useState(null);

    const filteredTransactions = transactions.filter((transaction) => {
        const matchesFilter =
            activeFilter === "All" || transaction.type === activeFilter;

        const matchesSearch =
            String(transaction.description || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(transaction.customer || "").toLowerCase().includes(searchTerm.toLowerCase());

        const matchesDate =
            selectedDate === "" || transaction.date === selectedDate;
            
        return matchesFilter && matchesSearch && matchesDate;
    });

    function handleEditClick(transaction) {
        setEditingTransaction(transaction);
    }

    function handleEditChange(e) {
        const { name, value } = e.target;

        setEditingTransaction((prev) => ({
            ...prev,
            [name]: name === "amount" ? Number(value) : value
        }));
    }

    function handleSaveEdit() {
        onEditTransaction(editingTransaction.id, editingTransaction);
        setEditingTransaction(null);
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">
                    Transactions
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    View and manage all your recorded transactions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_auto] items-end gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                />

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Filter by date
                    </label>

                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full max-w-xs px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>

                <button
                    onClick={() => {
                        setActiveFilter("All");
                        setSearchTerm("");
                        setSelectedDate("");
                    }}
                    className="text-sm text-green-600 hover:text-green-700 font-medium"
                >
                    Clear filters
                </button>
            </div>

            <div className="flex gap-3 mb-6">
                {["All", "Sale", "Expense", "Debt"].map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-4 py-2 rounded-lg border transition ${
                            activeFilter === filter
                                ? "bg-green-600 text-white border-green-600"
                                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                        }`}
                    >
                        {filter === "All" ? "All" : `${filter}s`}
                    </button>
                ))}
            </div>

            <p className="text-sm text-gray-500 mb-4">
                Showing {filteredTransactions.length} transactions
            </p>

            <div>
                {filteredTransactions.length > 0 ? (
                    filteredTransactions.map((transaction) => (
                        <div
                            key={transaction.id}
                            className="bg-white border border-gray-200 rounded-xl p-4 mb-3"
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3>{transaction.description}</h3>
                                    <p className={`font-semibold ${
                                        transaction.type === "Expense"
                                            ? "text-red-600"
                                            : transaction.type === "Sale"
                                            ? "text-green-600"
                                            : "text-orange-600"
                                    }`}>
                                        {transaction.type === "Expense" ? "-" : "+"}
                                        {formatCurrency(transaction.amount, currency, exchangeRates)}
                                    </p>
                                    <p className="text-sm text-gray-400">{formatDate(transaction.date, dateFormat)}</p>
                                </div>

                                <div className="flex flex-col items-end gap-3">
                                    
                                    <button
                                        onClick={() => handleEditClick(transaction)}
                                        className="text-sm text-blue-600 hover:text-blue-800"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => {
                                            const confirmed = window.confirm(
                                                "Are you sure you want to delete this transaction?"
                                            );

                                            if (confirmed) {
                                                onDeleteTransaction(transaction.id);
                                            }
                                        }}
                                        className="text-sm text-red-500 hover:text-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                            
                            {editingTransaction?.id === transaction.id && (
                                <div className="mt-4 border-t pt-4 space-y-3">
                                    <input
                                        type="text"
                                        name="description"
                                        value={editingTransaction.description}
                                        onChange={handleEditChange}
                                        placeholder="Description"
                                        className="w-full p-2 border rounded-lg"
                                    />

                                    <input
                                        type="number"
                                        name="amount"
                                        value={editingTransaction.amount}
                                        onChange={handleEditChange}
                                        placeholder="Amount"
                                        className="w-full p-2 border rounded-lg"
                                    />

                                    <select
                                        name="type"
                                        value={editingTransaction.type}
                                        onChange={handleEditChange}
                                        className="w-full p-2 border rounded-lg"
                                    >
                                        <option value="Sale">Sale</option>
                                        <option value="Expense">Expense</option>
                                        <option value="Debt">Debt</option>
                                    </select>

                                    <input
                                        type="date"
                                        name="date"
                                        value={editingTransaction.date}
                                        onChange={handleEditChange}
                                        className="w-full p-2 border rounded-lg"
                                    />

                                    <div className="flex gap-3">
                                        <button
                                            onClick={handleSaveEdit}
                                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                        >
                                            Save Changes
                                        </button>

                                        <button
                                            onClick={() => setEditingTransaction(null)}
                                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <p>No transactions found.</p>
                )}
            </div>
        </div>
    );
}

export default Transactions;