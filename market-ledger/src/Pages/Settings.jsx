import { useEffect, useState } from "react";

function Settings({
    transactions,
    onDeleteTransaction,
    onRestoreTransactions,
    businessProfile,
    setBusinessProfile
}) {
    const [success, setSuccess] = useState("");
    const [currency, setCurrency] = useState("NGN");
    const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
    const [profileForm, setProfileForm] = useState(businessProfile);

    useEffect(() => {
        const savedPreferences = localStorage.getItem("marketLedgerPreferences");

        if (savedPreferences) {
            const parsedPreferences = JSON.parse(savedPreferences);

            setCurrency(parsedPreferences.currency);
            setDateFormat(parsedPreferences.dateFormat);
        }
    }, []);

    useEffect(() => {
        setProfileForm(businessProfile);
    }, [businessProfile]);

    function handleChange(e) {
        const { name, value } = e.target;

        setProfileForm({
            ...profileForm,
            [name]: value
        });

        setSuccess("");
    }

    function handleSaveProfile() {
        setBusinessProfile(profileForm);

        localStorage.setItem(
            "marketLedgerBusinessProfile",
            JSON.stringify(profileForm)
        );

        setSuccess("Business profile updated successfully!");

        setTimeout(() => {
            setSuccess("");
        }, 5000);
    }

    function handleSavePreferences() {
        const preferences = {
            currency,
            dateFormat
        };

        localStorage.setItem(
            "marketLedgerPreferences",
            JSON.stringify(preferences)
        );
    }

    function handleExportTransactions() {
        if (transactions.length === 0) {
            alert("There are no transactions to export.");
            return;
        }

        const headers = ["Date", "Description", "Type", "Amount", "Customer"];

        const rows = transactions.map((transaction) => [
            transaction.date,
            transaction.description,
            transaction.type,
            transaction.amount,
            transaction.customer || ""
        ]);

        const csvContent = [
            headers,
            ...rows
        ].map((row) =>
            row.map((value) =>
                `"${String(value ?? "").replace(/"/g, '""')}"`
            ).join(",")
        ).join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "marketledger-transactions.csv";

        link.click();

        URL.revokeObjectURL(url);
    }

    function handleExportBackup() {
        const backupData = {
            transactions,
            businessProfile,
            preferences: {
                currency,
                dateFormat
            }
        };

        const jsonContent = JSON.stringify(backupData, null, 2);

        const blob = new Blob([jsonContent], {
            type: "application/json"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "marketledger-backup.json";

        link.click();

        URL.revokeObjectURL(url);
    }

    function handleImportBackup(e) {
        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const backupData = JSON.parse(event.target.result);

                if (
                !Array.isArray(backupData.transactions) ||
                !backupData.businessProfile ||
                !backupData.preferences
            ) {
                alert("This file is not a valid MarketLedger backup.");
                return;
            }

            const confirmed = window.confirm(
                "Restoring this backup will replace your current business data. Continue?"
            );

            if (!confirmed) return;

            onRestoreTransactions(backupData.transactions);

            setBusinessProfile(backupData.businessProfile);

            setCurrency(backupData.preferences.currency);

            setDateFormat(backupData.preferences.dateFormat);

            alert("Backup restored successfully.");
            } catch (error) {
                alert("Invalid backup file.");
            }
        };

        reader.readAsText(file);
    }

    function handleClearTransactions() {
        const confirmed = window.confirm(
            "Are you sure you want to delete all transactions? This action cannot be undone."
        );

        if (!confirmed) return;

        transactions.forEach((transaction) => {
            onDeleteTransaction(transaction.id);
        });
    }

    return (
        <section>
            <div>
                <h2 className="text-2xl font-bold text-gray-800">
                    Settings
                </h2>
                <p className="text-gray-500 mt-1">
                    Manage your business information and preferences.
                </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-800">
                    Business Profile
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                    Update your business information.
                </p>

                <div className="mt-6">
                    <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
                        Business Name
                    </label>

                    <input
                        type="text"
                        id="businessName"
                        name="businessName"
                        placeholder="Enter your business name"
                        value={profileForm.businessName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    />
                </div>

                <div className="mt-5">
                    <label htmlFor="ownerName" className="block text-sm font-medium text-gray-700 mb-2">
                        Owner's Name
                    </label>

                    <input
                        type="text"
                        id="ownerName"
                        name="ownerName"
                        placeholder="Enter owner's name"
                        value={profileForm.ownerName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    />
                </div>

                <div className="mt-5">
                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                    </label>

                    <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        placeholder="Enter your phone number"
                        value={profileForm.phoneNumber}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    />
                </div>

                <div className="mt-5">
                    <label htmlFor="businessType" className="block text-sm font-medium text-gray-700 mb-2">
                        Business Type
                    </label>

                    <select
                        id="businessType"
                        name="businessType"
                        value={profileForm.businessType}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    >
                        <option value="">Select business type</option>
                        <option value="Retail">Retail</option>
                        <option value="Food & Beverages">Food & Beverages</option>
                        <option value="Fashion">Fashion</option>
                        <option value="Services">Services</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {success && (
                    <p className="text-sm text-green-700 mt-4">
                        {success}
                    </p>
                )}

                <div className="mt-6 flex justify-end">
                    <button 
                        onClick={handleSaveProfile}
                        className="bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 transition"
                    >
                        Save Changes
                    </button>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-800">
                    Preferences
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                    Customize how MarketLedger displays your information.
                </p>

                <div className="mt-6">
                    <label
                        htmlFor="currency"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Currency
                    </label>

                    <select
                        id="currency"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    >
                        <option value="NGN">Nigerian Naira (₦)</option>
                        <option value="USD">US Dollar ($)</option>
                        <option value="GBP">British Pound (£)</option>
                        <option value="EUR">Euro (€)</option>
                    </select>
                </div>

                <div className="mt-5">
                    <label
                        htmlFor="dateFormat"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Date Format
                    </label>

                    <select
                        id="dateFormat"
                        value={dateFormat}
                        onChange={(e) => setDateFormat(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    >
                        <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                        <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                </div>

                <div className="mt-6 flex justify-end">
                    <button
                        onClick={handleSavePreferences}
                        className="bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 transition"
                    >
                        Save Preferences
                    </button>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-800">
                    Data Management
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                    Manage your business records and data.
                </p>

                <div className="mt-6">
                    <div>
                        <h4 className="font-medium text-gray-800">
                            Export Transactions
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                            Download your business transactions as a CSV file.
                        </p>
                    </div>

                    <button
                        onClick={handleExportTransactions}
                        className="mt-4 bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 transition"
                    >
                        Export CSV
                    </button>
                </div>

                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h4 className="font-medium text-gray-800">
                        Clear Business Data
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                        Permanently delete your saved transaction records.
                    </p>

                    <button
                        onClick={handleClearTransactions}
                        className="mt-4 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 transition"
                    >
                        Clear Transactions
                    </button>
                </div>

                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h4 className="font-medium text-gray-800">
                        Manage Backups
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                        Export or restore a backup of your business data.
                    </p>

                    <button 
                        onClick={handleExportBackup}
                        className="mt-4 bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 transition"
                    >
                        Export Backup
                    </button>

                    <input
                        type="file"
                        accept=".json,application/json"
                        onChange={handleImportBackup}
                    />
                </div>
            </div>
        </section>
    );
}

export default Settings;