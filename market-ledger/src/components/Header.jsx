function Header() {
    return (
        <header className="flex items-center justify-between shrink-0 h-20 bg-white border-b border-gray-200 px-8 py-5">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">
                    Dashboard
                </h2>
                <p className="text-sm text-gray-500">
                    Here's an overview of your business.
                </p>
            </div>

            <div className="text-right">
                <p className="font-semibold text-gray-800">
                    Demo Business
                </p>
                <p className="text-sm text-gray-500">
                    Business Owner
                </p>
            </div>
        </header>
    );
}

export default Header;