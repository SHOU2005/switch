const { useEffect, useState } = React;

window.Card = ({ children, className = '' }) => (
    <div className={`bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow ${className}`}>
        {children}
    </div>
);

window.Button = ({ children, onClick, variant = 'primary', className = '' }) => {
    const baseClass = "px-4 py-2 rounded-lg font-medium transition-colors";
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700",
        outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
        ghost: "text-gray-600 hover:bg-gray-100"
    };
    return (
        <button className={`${baseClass} ${variants[variant]} ${className}`} onClick={onClick}>
            {children}
        </button>
    );
};

window.Navbar = ({ activeTab, setTab }) => (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xl text-blue-600">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">S</div>
                Switch
            </div>
            <div className="flex gap-2">
                <Button variant={activeTab === 'home' ? 'primary' : 'ghost'} onClick={() => setTab('home')}>
                    🔍 Find Jobs
                </Button>
                <Button variant={activeTab === 'dashboard' ? 'primary' : 'ghost'} onClick={() => setTab('dashboard')}>
                    💼 For Employers
                </Button>
            </div>
        </div>
    </nav>
);

window.JobCard = ({ job }) => (
    <Card className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
            <div className="flex gap-3">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-xl font-bold">
                    {job.title[0]}
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">{job.title}</h3>
                    <p className="text-gray-500 text-sm">{job.company}</p>
                </div>
            </div>
            <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full">
                {job.type}
            </span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
            <span className="flex items-center gap-1">📍 {job.loc}</span>
            <span className="font-semibold text-gray-900">💰 {job.pay}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
            <Button variant="outline" onClick={() => alert('Opening WhatsApp...')}>💬 Chat</Button>
            <Button onClick={() => alert(`Calling ${job.phone}`)}>📞 Call Now</Button>
        </div>
    </Card>
);
