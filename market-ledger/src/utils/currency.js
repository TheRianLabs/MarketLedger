export const currencies = {
    NGN: {
        name: "Nigerian Naira",
        symbol: "₦"
    },
    USD: {
        name: "US Dollar",
        symbol: "$"
    },
    GBP: {
        name: "British Pound",
        symbol: "£"
    },
    EUR: {
        name: "Euro",
        symbol: "€"
    }
};

export function formatCurrency(amount, currency = "NGN", exchangeRates = {}) {
    const rate = currency === "NGN" ? 1 : exchangeRates[currency];

    if (typeof rate !== "number" || !Number.isFinite(rate)) {
        return "Rate unavailable";
    }

    const convertedAmount = amount * rate;

    return new Intl.NumberFormat("en", {
        style: "currency",
        currency,
        maximumFractionDigits: 2
    }).format(convertedAmount);
}