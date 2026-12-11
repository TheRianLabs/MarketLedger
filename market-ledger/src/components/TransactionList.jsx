import { formatCurrency } from "../utils/currency";
import { formatDate } from "../utils/date";

function TransactionList({
    transactions,
    currency,
    exchangeRates,
    dateFormat
}) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl mt-8 overflow-hidden">

            <div className="flex items-center justify-between p-5 border-b border-gray-200">
                <div>
                    <h3 className="font-semibold text-lg">Recent Transactions</h3>
                    <p className="text-sm text-gray-500">Your latest business activities</p>
                </div>

                <button className="text-sm text-green-700 font-medium">
                    View all
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500">
                        <tr>
                            <th className="p-3 md:p-4">Description</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Date</th>
                            <th className="p-4 text-right">Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions.map((transaction) => (
                            <tr key={transaction.id} className="border-t border-gray-100">
                                <td className="p-4 font-medium text-gray-800">
                                    {transaction.description}
                                </td>

                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                        transaction.type === "Sale"
                                            ? "bg-green-100 text-green-700"
                                            : transaction.type === "Expense"
                                            ? "bg-red-100 text-red-700"
                                            : "bg-yellow-100 text-yellow-700"
                                    }`}>
                                        {transaction.type}
                                    </span>
                                </td>

                                <td className="p-4 text-gray-500">
                                    {formatDate(transaction.date, dateFormat)}
                                </td>

                                <td className="p-4 text-right font-semibold">
                                    {formatCurrency(transaction.amount, currency, exchangeRates)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TransactionList;