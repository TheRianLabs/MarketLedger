import { TrendingUp, TrendingDown, Wallet, Clock } from "lucide-react";
import StatCard from "../components/StatCard";
import TransactionList from "../components/TransactionList";
import AddTransaction from "../components/AddTransaction";

function Dashboard({
    transactions,
    onAddTransaction,
    currency,
    exchangeRates,
    dateFormat
}) {
    const totalSales = transactions
        .filter((item) => item.type === "Sale")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpenses = transactions
        .filter((item) => item.type === "Expense")
        .reduce((total, item) => total + item.amount, 0);

    const totalDebts = transactions
        .filter((item) => item.type === "Debt")
        .reduce((total, item) => total + item.amount, 0);

    const estimatedProfit = totalSales - totalExpenses;

    return (
        <div>
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                    Business Overview
                </h2>

                <p className="text-gray-500 mt-1">
                    Track your business performance at a glance.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                    title="Total Sales"
                    amount={totalSales}
                    icon={TrendingUp}
                    description="Your recorded sales"
                    currency={currency}
                    exchangeRates={exchangeRates}
                />

                <StatCard
                    title="Total Expenses"
                    amount={totalExpenses}
                    icon={TrendingDown}
                    description="Your recorded expenses"
                    currency={currency}
                    exchangeRates={exchangeRates}
                />

                <StatCard
                    title="Outstanding Debts"
                    amount={totalDebts}
                    icon={Clock}
                    description="Money customers owe you"
                    currency={currency}
                    exchangeRates={exchangeRates}
                />

                <StatCard
                    title="Estimated Profit"
                    amount={estimatedProfit}
                    icon={Wallet}
                    description="Sales minus expenses"
                    currency={currency}
                    exchangeRates={exchangeRates}
                />

            </div>

            <AddTransaction onAddTransaction={onAddTransaction} />

            <TransactionList 
                transactions={transactions} 
                currency={currency}
                exchangeRates={exchangeRates}
                dateFormat={dateFormat}
            />
        </div>
    );
}

export default Dashboard;