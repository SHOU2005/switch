const { useState } = React;

const App = () => {
    const [view, setView] = useState('landing');
    const [showAuth, setShowAuth] = useState(false);
    const [user, setUser] = useState(null);

    const handleAuthSuccess = (userData) => {
        setUser(userData);
        setShowAuth(false);
        setView('home');
    };

    const handleLogout = () => {
        setUser(null);
        setView('landing');
    };

    return (
        <div className="min-h-screen bg-white font-sans">
            {view === 'landing' && !user && (
                <PremiumLandingPage onGetStarted={() => setShowAuth(true)} />
            )}

            {user && (
                <>
                    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm">
                        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
                                <span className="font-bold text-lg">Switch</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-600">Hi, {user.name} 👋</span>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm text-red-600 font-semibold hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    </header>

                    <main className="pt-16 pb-20">
                        {view === 'home' && <NewHomePage />}
                        {view === 'applied' && <EnhancedAppliedPage />}
                        {view === 'community' && <EnhancedCommunityPage />}
                        {view === 'profile' && <EnhancedProfilePage user={user} />}
                    </main>

                    <BottomNav activeTab={view} setTab={setView} />
                </>
            )}

            {showAuth && (
                <AuthModal
                    onClose={() => setShowAuth(false)}
                    onSuccess={handleAuthSuccess}
                />
            )}
        </div>
    );
};

window.EnhancedAppliedPage = () => {
    const [applications] = useState([
        { id: 1, job: 'Delivery Partner', company: 'Swiggy', status: 'Interview Scheduled', date: '2 days ago', salary: '₹18k-25k', interview: 'Tomorrow 11 AM' },
        { id: 2, job: 'Security Guard', company: 'G4S', status: 'Under Review', date: '5 days ago', salary: '₹14k-22k', interview: null },
        { id: 3, job: 'Office Boy', company: 'TCS', status: 'Shortlisted', date: '1 week ago', salary: '₹12k-18k', interview: 'Pending' }
    ]);

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Meri Applications 📋</h2>
                <p className="text-gray-600">Aapne {applications.length} jobs mein apply kiya hai</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 border-2 border-emerald-200">
                    <div className="text-2xl font-bold text-emerald-600">12</div>
                    <div className="text-xs text-gray-600">Total Applied</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border-2 border-blue-200">
                    <div className="text-2xl font-bold text-blue-600">3</div>
                    <div className="text-xs text-gray-600">Interviews</div>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-yellow-200">
                    <div className="text-2xl font-bold text-orange-600">5</div>
                    <div className="text-xs text-gray-600">Pending</div>
                </div>
            </div>

            {/* Applications List */}
            <div className="space-y-4">
                {applications.map(app => (
                    <div key={app.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-emerald-300 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                                <h3 className="font-bold text-xl mb-1">{app.job}</h3>
                                <p className="text-gray-600 mb-2">{app.company}</p>
                                <p className="text-emerald-600 font-bold">{app.salary}</p>
                            </div>
                            <span className={`px-4 py-2 rounded-full text-sm font-bold ${app.status === 'Interview Scheduled'
                                    ? 'bg-emerald-100 text-emerald-700 animate-pulse'
                                    : app.status === 'Shortlisted'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                {app.status}
                            </span>
                        </div>

                        {app.interview && app.status === 'Interview Scheduled' && (
                            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded mb-4">
                                <p className="text-sm font-semibold text-emerald-800">
                                    🎯 Interview: {app.interview}
                                </p>
                            </div>
                        )}

                        <div className="flex gap-2">
                            <button className="flex-1 bg-emerald-500 text-white py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-colors">
                                📞 Call HR
                            </button>
                            <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                                💬 Message
                            </button>
                        </div>

                        <p className="text-sm text-gray-500 mt-3">Applied {app.date}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

window.EnhancedCommunityPage = () => {
    const [posts] = useState([
        { id: 1, author: 'Rajesh K.', role: 'Delivery Partner', content: 'Bhai log! Swiggy mein joining ho gayi! Pehli salary aa gayi 🎉 Thanks Switch!', likes: 45, comments: 12, time: '2h ago', verified: true },
        { id: 2, author: 'Priya S.', role: 'Retail Staff', content: 'Interview tips chahiye... Kal Reliance mein interview hai 😰', likes: 12, comments: 8, time: '5h ago', verified: false },
        { id: 3, author: 'Amit P.', role: 'Security Guard', content: 'G4S mein kaam karta hoon. Salary time pe aati hai. Recommend karta hoon! 👍', likes: 28, comments: 5, time: '1d ago', verified: true }
    ]);

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold mb-6">Community 💬</h2>

            {/* Post Input */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 mb-8 shadow-lg">
                <textarea
                    placeholder="Apna experience share karo... 💭"
                    className="w-full p-4 border-2 border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    rows="3"
                />
                <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-2">
                        <button className="text-2xl hover:scale-125 transition-transform">📷</button>
                        <button className="text-2xl hover:scale-125 transition-transform">😊</button>
                    </div>
                    <button className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                        Post Karo
                    </button>
                </div>
            </div>

            {/* Posts */}
            <div className="space-y-6">
                {posts.map(post => (
                    <div key={post.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                {post.author[0]}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <div className="font-bold text-lg">{post.author}</div>
                                    {post.verified && <span className="text-emerald-500">✓</span>}
                                </div>
                                <div className="text-sm text-gray-500">{post.role} • {post.time}</div>
                            </div>
                        </div>
                        <p className="text-gray-800 mb-4 text-lg leading-relaxed">{post.content}</p>
                        <div className="flex gap-6 text-gray-600">
                            <button className="flex items-center gap-2 hover:text-emerald-600 transition-colors">
                                <span className="text-xl">❤️</span>
                                <span className="font-semibold">{post.likes}</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                                <span className="text-xl">💬</span>
                                <span className="font-semibold">{post.comments}</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-purple-600 transition-colors">
                                <span className="text-xl">🔗</span>
                                <span className="font-semibold">Share</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

window.EnhancedProfilePage = ({ user }) => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {/* Profile Header */}
            <div className="bg-gradient-to-br from-emerald-500 to-green-600 text-white rounded-3xl p-8 mb-6 shadow-2xl">
                <div className="flex items-center gap-6 mb-6">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-emerald-600 text-5xl font-bold shadow-xl">
                        {user.name[0]}
                    </div>
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-2">{user.name}</h2>
                        <p className="text-emerald-100 mb-2">{user.phone}</p>
                        <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                            {user.role === 'seeker' ? '🔍 Job Seeker' : '💼 Employer'}
                        </span>
                    </div>
                    <button className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                        Edit Profile
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold">12</div>
                        <div className="text-sm text-emerald-100">Jobs Applied</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold">3</div>
                        <div className="text-sm text-emerald-100">Interviews</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold">85%</div>
                        <div className="text-sm text-emerald-100">Profile Score</div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
                <button className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-emerald-500 hover:shadow-lg transition-all">
                    <div className="text-3xl mb-2">📄</div>
                    <div className="font-bold text-lg mb-1">Resume Builder</div>
                    <div className="text-sm text-gray-600">Apna resume banao (optional)</div>
                </button>
                <button className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-emerald-500 hover:shadow-lg transition-all">
                    <div className="text-3xl mb-2">🎯</div>
                    <div className="font-bold text-lg mb-1">Job Preferences</div>
                    <div className="text-sm text-gray-600">Apni pasand set karo</div>
                </button>
            </div>

            {/* Settings */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-xl mb-4">Settings ⚙️</h3>
                <div className="space-y-3">
                    <button className="w-full text-left px-4 py-4 hover:bg-emerald-50 rounded-xl transition-colors flex items-center justify-between">
                        <span className="flex items-center gap-3">
                            <span className="text-2xl">🔔</span>
                            <span className="font-semibold">Notifications</span>
                        </span>
                        <span className="text-emerald-600">→</span>
                    </button>
                    <button className="w-full text-left px-4 py-4 hover:bg-emerald-50 rounded-xl transition-colors flex items-center justify-between">
                        <span className="flex items-center gap-3">
                            <span className="text-2xl">🌐</span>
                            <span className="font-semibold">Language: Hindi/English</span>
                        </span>
                        <span className="text-emerald-600">→</span>
                    </button>
                    <button className="w-full text-left px-4 py-4 hover:bg-emerald-50 rounded-xl transition-colors flex items-center justify-between">
                        <span className="flex items-center gap-3">
                            <span className="text-2xl">🔒</span>
                            <span className="font-semibold">Privacy & Security</span>
                        </span>
                        <span className="text-emerald-600">→</span>
                    </button>
                    <button className="w-full text-left px-4 py-4 hover:bg-emerald-50 rounded-xl transition-colors flex items-center justify-between">
                        <span className="flex items-center gap-3">
                            <span className="text-2xl">❓</span>
                            <span className="font-semibold">Help & Support</span>
                        </span>
                        <span className="text-emerald-600">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
