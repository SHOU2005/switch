const { useState, useEffect } = React;
const API_BASE = "http://127.0.0.1:8000";

window.NewHomePage = () => {
    const [jobs, setJobs] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [filter, setFilter] = useState('all');
    const [savedJobs, setSavedJobs] = useState([]);
    const [showFilters, setShowFilters] = useState(false);
    const [salaryRange, setSalaryRange] = useState([0, 50000]);
    const [distance, setDistance] = useState(10);
    const [jobType, setJobType] = useState('all');

    useEffect(() => {
        fetch(`${API_BASE}/jobs`)
            .then(res => res.json())
            .then(data => setJobs(data))
            .catch(console.error);
    }, []);

    const handleSwipe = (direction, job) => {
        if (direction === 'right') {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTKXh8LJnHgU2jdXzzn0vBSh+zPDajkALFF+16+mjUxILSKHf8LdlHQU0i9Tz0H4wBSh+zPDajkALFF+16+mjUxILSKHf8LdlHQU0i9Tz0H4wBSh+zPDajkALFF+16+mjUxILSKHf8LdlHQU0i9Tz0H4wBSh+zPDajkALFF+16+mjUxILSKHf8LdlHQU0i9Tz0H4wBSh+zPDajkALFF+16+mjUxILSKHf8LdlHQU0i9Tz0H4wBSh+zPDajkAL');
            audio.play().catch(() => { });
            alert(`✅ Applied to ${job.title}!\n\n📞 HR aapko 24 ghante mein call karega.\n📍 Location: ${job.loc}\n💰 Salary: ${job.pay}`);
        }
        setCurrentIndex(prev => Math.min(prev + 1, jobs.length - 1));
    };

    const handleSave = (job) => {
        if (!savedJobs.find(j => j.id === job.id)) {
            setSavedJobs(prev => [...prev, job]);
            alert(`💚 ${job.title} saved! Aap isse baad mein apply kar sakte ho.`);
        }
    };

    const filteredJobs = jobs.filter(job => {
        if (filter !== 'all' && !job.title.toLowerCase().includes(filter.toLowerCase())) return false;
        if (jobType !== 'all' && job.type !== jobType) return false;
        return true;
    });

    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pb-20">
            {/* Enhanced Header with Gradient */}
            <div className="bg-gradient-to-r from-emerald-500 via-green-600 to-emerald-500 text-white py-8 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-3xl font-bold mb-1">Namaste! 👋</h1>
                            <p className="text-emerald-100">Aaj ki taaza jobs dekho</p>
                        </div>
                        <button className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl font-semibold hover:bg-white/30 transition-all">
                            🔔 Notifications
                        </button>
                    </div>

                    {/* Quick Stats with Animation */}
                    <div className="grid grid-cols-4 gap-3">
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-2xl font-bold">{filteredJobs.length}</div>
                            <div className="text-xs text-emerald-100">Available</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-2xl font-bold">{savedJobs.length}</div>
                            <div className="text-xs text-emerald-100">Saved</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-2xl font-bold">12</div>
                            <div className="text-xs text-emerald-100">Applied</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-2xl font-bold">3</div>
                            <div className="text-xs text-emerald-100">Interviews</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-5xl mx-auto px-4 -mt-6 mb-6">
                <div className="bg-white rounded-2xl shadow-xl p-4">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="🔍 Job search karo... (e.g., Delivery, Security)"
                            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all"
                        />
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="bg-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-600 transition-all flex items-center gap-2"
                        >
                            🎛️ Filters
                        </button>
                    </div>

                    {/* Advanced Filters */}
                    {showFilters && (
                        <div className="mt-4 pt-4 border-t border-gray-200 space-y-4 animate-slide-down">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Job Type</label>
                                <div className="flex gap-2 flex-wrap">
                                    {['all', 'Full-time', 'Part-time', 'Contract'].map(type => (
                                        <button
                                            key={type}
                                            onClick={() => setJobType(type)}
                                            className={`px-4 py-2 rounded-lg font-semibold transition-all ${jobType === type
                                                    ? 'bg-emerald-500 text-white'
                                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                }`}
                                        >
                                            {type === 'all' ? 'Sab' : type}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Distance: {distance} km</label>
                                <input
                                    type="range"
                                    min="1"
                                    max="50"
                                    value={distance}
                                    onChange={(e) => setDistance(e.target.value)}
                                    className="w-full"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Category Filters */}
            <div className="max-w-5xl mx-auto px-4 mb-8">
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {['all', 'Delivery', 'Retail', 'Security', 'Office', 'Driver', 'Cook'].map(type => (
                        <button
                            key={type}
                            onClick={() => setFilter(type)}
                            className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${filter === type
                                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg scale-105'
                                    : 'bg-white text-gray-600 hover:bg-gray-50 shadow'
                                }`}
                        >
                            {type === 'all' ? '🔥 Sab Jobs' : type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Job Recommendations */}
            <div className="max-w-5xl mx-auto px-4 mb-8">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
                    <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                        <span>🎯</span> Aapke Liye Recommended
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        {filteredJobs.slice(0, 3).map(job => (
                            <div key={job.id} className="bg-white rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer">
                                <div className="flex items-start justify-between mb-2">
                                    <h4 className="font-bold">{job.title}</h4>
                                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">NEW</span>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">{job.company}</p>
                                <p className="text-emerald-600 font-bold text-sm">{job.pay}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Swipeable Cards */}
            <div className="max-w-5xl mx-auto px-4 mb-12">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Aaj Ki Fresh Jobs 🆕</h2>
                    <div className="text-sm text-gray-600">
                        {currentIndex + 1} / {filteredJobs.length}
                    </div>
                </div>

                {filteredJobs.length > 0 ? (
                    <>
                        <div className="relative h-[600px]">
                            {filteredJobs.slice(currentIndex, currentIndex + 3).reverse().map((job, idx) => (
                                <div key={job.id} style={{ zIndex: 3 - idx }}>
                                    <SwipeableJobCard job={job} onSwipe={handleSwipe} onSave={handleSave} />
                                </div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-center gap-6 mt-8">
                            <button
                                onClick={() => handleSwipe('left', filteredJobs[currentIndex])}
                                className="group w-20 h-20 bg-white border-4 border-red-300 rounded-full flex flex-col items-center justify-center hover:bg-red-50 transition-all shadow-xl hover:scale-110"
                            >
                                <span className="text-3xl">❌</span>
                                <span className="text-xs text-gray-600 mt-1">Skip</span>
                            </button>
                            <button
                                onClick={() => handleSave(filteredJobs[currentIndex])}
                                className="group w-20 h-20 bg-white border-4 border-yellow-300 rounded-full flex flex-col items-center justify-center hover:bg-yellow-50 transition-all shadow-xl hover:scale-110"
                            >
                                <span className="text-3xl">💚</span>
                                <span className="text-xs text-gray-600 mt-1">Save</span>
                            </button>
                            <button
                                onClick={() => handleSwipe('right', filteredJobs[currentIndex])}
                                className="group w-20 h-20 bg-white border-4 border-emerald-300 rounded-full flex flex-col items-center justify-center hover:bg-emerald-50 transition-all shadow-xl hover:scale-110"
                            >
                                <span className="text-3xl">✅</span>
                                <span className="text-xs text-gray-600 mt-1">Apply</span>
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
                        <div className="text-6xl mb-4">😔</div>
                        <p className="text-xl text-gray-600 mb-4">Abhi koi job nahi hai is category mein</p>
                        <button
                            onClick={() => setFilter('all')}
                            className="bg-emerald-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-emerald-600 transition-all"
                        >
                            Sab Jobs Dekho
                        </button>
                    </div>
                )}
            </div>

            {/* Saved Jobs Section */}
            {savedJobs.length > 0 && (
                <div className="max-w-5xl mx-auto px-4 mb-12">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Saved Jobs 💚 ({savedJobs.length})</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {savedJobs.map(job => (
                            <div key={job.id} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-lg transition-all">
                                <h3 className="font-bold text-lg mb-2">{job.title}</h3>
                                <p className="text-gray-600 mb-2">{job.company}</p>
                                <p className="text-emerald-600 font-bold mb-4">{job.pay}</p>
                                <button
                                    onClick={() => handleSwipe('right', job)}
                                    className="w-full bg-emerald-500 text-white py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-all"
                                >
                                    Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Pro Tips */}
            <div className="max-w-5xl mx-auto px-4">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <span>💡</span> Pro Tips - Job Jaldi Kaise Paye?
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex gap-3">
                            <span className="text-2xl">⏰</span>
                            <div>
                                <h4 className="font-semibold mb-1">Best Time to Apply</h4>
                                <p className="text-sm text-gray-700">Subah 9-11 baje apply karo - jaldi response milta hai!</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <span className="text-2xl">📱</span>
                            <div>
                                <h4 className="font-semibold mb-1">Phone Ready Rakho</h4>
                                <p className="text-sm text-gray-700">HR 24 ghante mein call kar sakta hai</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <span className="text-2xl">🎯</span>
                            <div>
                                <h4 className="font-semibold mb-1">Multiple Jobs Apply Karo</h4>
                                <p className="text-sm text-gray-700">Ek din mein 5-10 jobs apply karo for best results</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <span className="text-2xl">✅</span>
                            <div>
                                <h4 className="font-semibold mb-1">Profile Complete Karo</h4>
                                <p className="text-sm text-gray-700">Complete profile se 3x zyada calls aate hain</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes slide-down {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-down { animation: slide-down 0.3s ease-out; }
            `}</style>
        </div>
    );
};
