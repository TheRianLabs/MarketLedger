import { LayoutDashboard, ArrowLeftRight, Bot, Settings, Wallet } from "lucide-react";

function Sidebar({ activePage, onNavigate, isSidebarOpen, setIsSidebarOpen }) {
    return (
        <aside 
            className={`fixed inset-y-0 left-0 z-40 w-64 h-screen bg-white border-r border-gray-200 p-6 transform transition-transform duration-300 md:static md:translate-x-0 md:shrink-0 ${
            isSidebarOpen 
            ? "translate-x-0" 
            : "-translate-x-full"
        }`}>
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
                    onClick={() => {
                        onNavigate("dashboard");
                        setIsSidebarOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                        activePage === "dashboard"
                            ? "bg-green-800 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </button>

                <button 
                    onClick={() => {
                        onNavigate("transactions");
                        setIsSidebarOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                        activePage === "transactions"
                            ? "bg-green-800 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                    <ArrowLeftRight size={20} />
                    Transactions
                </button>

                <button 
                    onClick={() => {
                        onNavigate("ai");
                        setIsSidebarOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                        activePage === "ai"
                            ? "bg-green-800 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                    <Bot size={20} />
                    AI Assistant
                </button>

                <button 
                    onClick={() => {
                        onNavigate("settings");
                        setIsSidebarOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                        activePage === "settings"
                            ? "bg-green-800 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                    <Settings size={20} />
                    Settings
                </button>
            </nav>
        </aside>
    );
}

export default Sidebar;