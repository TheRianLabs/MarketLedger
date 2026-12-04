import { useState } from "react";

function AddTransaction({ onAddTransaction }) {
    const [formData, setFormData] = useState({
        description: "",
        amount: "",
        type: "Sale",
        date: new Date().toISOString().split("T")[0]
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!formData.description.trim() || Number(formData.amount) <= 0) {
            return;
        }

        onAddTransaction({
            ...formData,
            amount: Number(formData.amount)
        });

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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                    <label className="block text-sm mb-2">Description</label>
                    <input
                        type="text"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="e.g. Rice sales"
                        className="w-full border rounded-lg p-3"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm mb-2">Amount (₦)</label>
                    <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="Enter amount"
                        min="1"
                        className="w-full border rounded-lg p-3"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm mb-2">Transaction Type</label>
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    >
                        <option value="Sale">Sale</option>
                        <option value="Expense">Expense</option>
                        <option value="Debt">Debt</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm mb-2">Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                        required
                    />
                </div>

            </div>

            <button
                type="submit"
                className="bg-green-800 text-white px-6 py-3 rounded-lg mt-6 hover:bg-green-900"
            >
                Save Transaction
            </button>

        </form>
    );
}

export default AddTransaction;