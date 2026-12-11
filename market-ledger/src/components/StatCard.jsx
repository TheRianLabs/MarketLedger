import { formatCurrency } from "../utils/currency";

function StatCard({ title, amount, icon: Icon, description, currency, exchangeRates }) {
    return (
        <div className="bg-white p-5 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500">{title}</p>

                <div className="bg-green-50 text-green-700 p-2 rounded-lg">
                    <Icon size={20} />
                </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
                {formatCurrency(amount, currency, exchangeRates)}
            </h3>

            <p className="text-xs text-gray-500 mt-2">
                {description}
            </p>
        </div>
    );
}

export default StatCard;