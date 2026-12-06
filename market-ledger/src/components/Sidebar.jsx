import { LayoutDashboard, ArrowLeftRight, Bot, Settings, Wallet } from "lucide-react";

function Sidebar({ onNavigate }) {
    return (
        <aside className="w-64 h-screen shrink-0 bg-white border-r border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-12">
                <div className="bg-green-800 text-white p-2 rounded-lg">
                    <Wallet size={22} />
                </div>
                <h1 className="text-xl font-bold text-gray-900">
                    MarketLedger
                </h1>
            </div>

            <nav className="flex flex-col gap-3">
                <button
                    onClick={() => onNavigate("dashboard")}
                    className="flex items-center gap-3 bg-green-800 text-white p-3 rounded-lg"
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </button>

                <button 
                    onClick={() => onNavigate("transactions")}
                    className="flex items-center gap-3 text-gray-600 p-3 rounded-lg hover:bg-gray-100"
                >
                    <ArrowLeftRight size={20} />
                    Transactions
                </button>

                <button 
                    onClick={() => onNavigate("ai")}
                    className="flex items-center gap-3 text-gray-600 p-3 rounded-lg hover:bg-gray-100"
                >
                    <Bot size={20} />
                    AI Assistant
                </button>

                <button 
                    onClick={() => onNavigate("settings")}
                    className="flex items-center gap-3 text-gray-600 p-3 rounded-lg hover:bg-gray-100"
                >
                    <Settings size={20} />
                    Settings
                </button>
            </nav>
        </aside>
    );
}

export default Sidebar;