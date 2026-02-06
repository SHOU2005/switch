window.BottomNav = ({ activeTab, setTab }) => {
    const tabs = [
        { id: 'home', icon: '🏠', label: 'Home' },
        { id: 'applied', icon: '📋', label: 'Applied' },
        { id: 'community', icon: '💬', label: 'Community' },
        { id: 'profile', icon: '👤', label: 'Profile' }
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
            <div className="flex justify-around items-center h-16 max-w-md mx-auto">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setTab(tab.id)}
                        className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${activeTab === tab.id ? 'text-emerald-600' : 'text-gray-400'
                            }`}
                    >
                        <span className="text-2xl mb-1">{tab.icon}</span>
                        <span className="text-xs font-medium">{tab.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
