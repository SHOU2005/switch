const { useState } = React;

window.EnhancedAppliedPage = () => {
    const [filter, setFilter] = useState('all');
    const [applications] = useState([
        {
            id: 1,
            job: 'Delivery Partner',
            company: 'Swiggy',
            status: 'Interview Scheduled',
            date: '2 days ago',
            salary: '₹18k-25k',
            interview: 'Tomorrow 11 AM',
            interviewType: 'Phone Call',
            hr: 'Rahul Sharma',
            hrPhone: '+91-9876543210',
            tips: 'Apne documents ready rakho. Punctual raho!'
        },
        {
            id: 2,
            job: 'Security Guard',
            company: 'G4S',
            status: 'Under Review',
            date: '5 days ago',
            salary: '₹14k-22k',
            interview: null,
            progress: 60
        },
        {
            id: 3,
            job: 'Office Boy',
            company: 'TCS',
            status: 'Shortlisted',
            date: '1 week ago',
            salary: '₹12k-18k',
            interview: 'Pending',
            progress: 80
        },
        {
            id: 4,
            job: 'Driver',
            company: 'Ola',
            status: 'Applied',
            date: '3 days ago',
            salary: '₹20k-30k',
            interview: null,
            progress: 30
        },
        {
            id: 5,
            job: 'Cook',
            company: 'Taj Hotels',
            status: 'Rejected',
            date: '2 weeks ago',
            salary: '₹15k-25k',
            interview: null,
            feedback: 'Experience kam tha. Next time try karo!'
        }
    ]);

    const filteredApps = filter === 'all'
        ? applications
        : applications.filter(app => app.status.toLowerCase().includes(filter.toLowerCase()));

    const stats = {
        total: applications.length,
        interviews: applications.filter(a => a.status === 'Interview Scheduled').length,
        pending: applications.filter(a => a.status === 'Under Review' || a.status === 'Applied').length,
        shortlisted: applications.filter(a => a.status === 'Shortlisted').length
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Meri Applications 📋</h2>
                <p className="text-gray-600">Track karo apni job applications</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 border-2 border-emerald-200 hover:scale-105 transition-all cursor-pointer">
                    <div className="text-3xl font-bold text-emerald-600">{stats.total}</div>
                    <div className="text-xs text-gray-600 mt-1">Total Applied</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border-2 border-blue-200 hover:scale-105 transition-all cursor-pointer">
                    <div className="text-3xl font-bold text-blue-600">{stats.interviews}</div>
                    <div className="text-xs text-gray-600 mt-1">Interviews</div>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-yellow-200 hover:scale-105 transition-all cursor-pointer">
                    <div className="text-3xl font-bold text-orange-600">{stats.pending}</div>
                    <div className="text-xs text-gray-600 mt-1">Pending</div>
                </div>
                <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-xl p-4 border-2 border-pink-200 hover:scale-105 transition-all cursor-pointer">
                    <div className="text-3xl font-bold text-pink-600">{stats.shortlisted}</div>
                    <div className="text-xs text-gray-600 mt-1">Shortlisted</div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {['all', 'Interview', 'Shortlisted', 'Review', 'Applied', 'Rejected'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${filter === f
                                ? 'bg-emerald-500 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {f === 'all' ? 'Sab' : f}
                    </button>
                ))}
            </div>

            {/* Applications List */}
            <div className="space-y-4">
                {filteredApps.map(app => (
                    <div key={app.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-emerald-300 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-bold text-xl">{app.job}</h3>
                                    <span className={`px-4 py-1 rounded-full text-sm font-bold ${app.status === 'Interview Scheduled'
                                            ? 'bg-emerald-100 text-emerald-700 animate-pulse'
                                            : app.status === 'Shortlisted'
                                                ? 'bg-blue-100 text-blue-700'
                                                : app.status === 'Rejected'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                        {app.status}
                                    </span>
                                </div>
                                <p className="text-gray-600 mb-2">{app.company}</p>
                                <p className="text-emerald-600 font-bold">{app.salary}</p>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        {app.progress && (
                            <div className="mb-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600">Application Progress</span>
                                    <span className="font-bold text-emerald-600">{app.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-gradient-to-r from-emerald-500 to-green-600 h-2 rounded-full transition-all"
                                        style={{ width: `${app.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}

                        {/* Interview Details */}
                        {app.interview && app.status === 'Interview Scheduled' && (
                            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded mb-4">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">📅</span>
                                    <div className="flex-1">
                                        <p className="font-semibold text-emerald-800 mb-2">
                                            Interview: {app.interview}
                                        </p>
                                        <p className="text-sm text-gray-700 mb-1">
                                            <strong>Type:</strong> {app.interviewType}
                                        </p>
                                        <p className="text-sm text-gray-700 mb-1">
                                            <strong>HR Contact:</strong> {app.hr} ({app.hrPhone})
                                        </p>
                                        <p className="text-sm text-emerald-700 mt-2">
                                            💡 <strong>Tip:</strong> {app.tips}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Rejection Feedback */}
                        {app.status === 'Rejected' && app.feedback && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded mb-4">
                                <p className="text-sm text-red-800">
                                    <strong>Feedback:</strong> {app.feedback}
                                </p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                            {app.status === 'Interview Scheduled' && (
                                <>
                                    <button className="flex-1 bg-emerald-500 text-white py-3 rounded-lg font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">
                                        <span>📞</span> Call HR
                                    </button>
                                    <button className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                                        <span>📚</span> Interview Prep
                                    </button>
                                </>
                            )}
                            {app.status !== 'Interview Scheduled' && app.status !== 'Rejected' && (
                                <>
                                    <button className="flex-1 bg-emerald-500 text-white py-3 rounded-lg font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">
                                        <span>📞</span> Call HR
                                    </button>
                                    <button className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                                        <span>💬</span> Message
                                    </button>
                                </>
                            )}
                            {app.status === 'Rejected' && (
                                <button className="flex-1 bg-emerald-500 text-white py-3 rounded-lg font-semibold hover:bg-emerald-600 transition-colors">
                                    Similar Jobs Dekho
                                </button>
                            )}
                        </div>

                        <p className="text-sm text-gray-500 mt-3">Applied {app.date}</p>
                    </div>
                ))}
            </div>

            {/* Interview Preparation Tips */}
            {stats.interviews > 0 && (
                <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <span>🎯</span> Interview Tips - Tayari Kaise Kare?
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex gap-3">
                            <span className="text-2xl">👔</span>
                            <div>
                                <h4 className="font-semibold mb-1">Dress Code</h4>
                                <p className="text-sm text-gray-700">Saaf-suthra kapde pehno. First impression matters!</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <span className="text-2xl">📄</span>
                            <div>
                                <h4 className="font-semibold mb-1">Documents</h4>
                                <p className="text-sm text-gray-700">Aadhaar, PAN, photos ready rakho</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <span className="text-2xl">⏰</span>
                            <div>
                                <h4 className="font-semibold mb-1">Punctuality</h4>
                                <p className="text-sm text-gray-700">10 minute pehle pahunch jao</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <span className="text-2xl">😊</span>
                            <div>
                                <h4 className="font-semibold mb-1">Confidence</h4>
                                <p className="text-sm text-gray-700">Smile karo aur confident raho!</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
