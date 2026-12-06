import { useState } from "react";

function AddTransaction({ onAddTransaction }) {
    const [formData, setFormData] = useState({
        description: "",
        amount: "",
        type: "Sale",
        date: new Date().toISOString().split("T")[0]
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    // const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(e) {
        setError("");
        setSuccess("");

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!formData.description.trim()) {
            setError("Please enter a transaction description.");
            return;
        }

        const amount = Number(formData.amount);

        if (amount > Number.MAX_SAFE_INTEGER) {
            setError("Amount is too large.");
            return;
        }

        if (!formData.amount || !Number.isInteger(amount) || amount <= 0) {
            setError("Please enter a valid whole-number amount.");
            return;
        }

        setError("");
        // setIsSubmitting(true);

        onAddTransaction({
            ...formData,
            amount: Number(formData.amount)
        });

        setSuccess("Transaction saved successfully!");
        // setIsSubmitting(false);

        setFormData({
            description: "",
            amount: "",
            type: "Sale",
            date: new Date().toISOString().split("T")[0]
        });
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-gray-200 mt-8">

            <h3 className="text-lg font-semibold mb-5">
                Add New Transaction
            </h3>

            {error && (
                <p className="text-sm text-red-600 mb-4">
                    {error}
                </p>
            )}

            {success && (
                <p className="text-sm text-green-600 mb-4">
                    {success}
                </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                    <label htmlFor="description" className="block text-sm mb-2">
                        Description
                    </label>
                    <input
                        type="text"
                        name="description"
                        id="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="e.g. Rice sales"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                    />
                </div>

                <div>
                    <label htmlFor="amount" className="block text-sm mb-2">
                        Amount (₦)
                    </label>
                    <input
                        type="number"
                        name="amount"
                        id="amount"
                        step="1"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="Enter amount"
                        min="1"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                    />
                </div>

                <div>
                    <label htmlFor="type" className="block text-sm mb-2">
                        Transaction Type
                    </label>
                    <select
                        name="type"
                        id="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                    >
                        <option value="Sale">Sale</option>
                        <option value="Expense">Expense</option>
                        <option value="Debt">Debt</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="date" className="block text-sm mb-2">
                        Date
                    </label>
                    <input
                        type="date"
                        name="date"
                        id="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                        required
                    />
                </div>

            </div>

            <button
                type="submit"
                className="bg-green-800 text-white px-6 py-3 rounded-lg mt-6 hover:bg-green-900 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
            >
                Save Transaction
            </button>

        </form>
    );
}

export default AddTransaction;