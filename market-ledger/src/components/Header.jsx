import { Menu, X } from "lucide-react";

function Header({
    isSidebarOpen,
    setIsSidebarOpen,
    businessProfile
}) {
    return (
        <header className="flex items-center justify-between shrink-0 min-h-20 bg-white border-b border-gray-200 px-4 md:px-8 py-4">

            <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="md:hidden text-gray-700"
            >
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className="flex-1 min-w-0 ml-3">
                <h2 className="text-2xl font-bold text-gray-900">
                    Dashboard
                </h2>
                <p className="text-sm text-gray-500">
                    Here's an overview of your business.
                </p>
            </div>

            <div className="hidden sm:block text-right">
                <p className="font-semibold text-gray-800">
                    {businessProfile.businessName || "Your Business"}
                </p>
                <p className="text-sm text-gray-500">
                    {businessProfile.ownerName || "Business Owner"}
                </p>
            </div>
        </header>
    );
}

export default Header;