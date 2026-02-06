const { useState } = React;

window.EnhancedProfilePage = ({ user }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [editMode, setEditMode] = useState(false);

    const achievements = [
        { icon: '🎯', title: 'First Job Applied', desc: 'Applied to your first job', unlocked: true },
        { icon: '🔥', title: '10 Applications', desc: 'Applied to 10 jobs', unlocked: true },
        { icon: '⭐', title: 'Profile Complete', desc: 'Completed your profile 100%', unlocked: true },
        { icon: '💼', title: 'First Interview', desc: 'Got your first interview call', unlocked: true },
        { icon: '🏆', title: 'Job Master', desc: 'Applied to 50+ jobs', unlocked: false },
        { icon: '👑', title: 'Community Star', desc: 'Got 100+ likes on posts', unlocked: false }
    ];

    const skills = [
        { name: 'Communication', level: 80 },
        { name: 'Punctuality', level: 95 },
        { name: 'Team Work', level: 70 },
        { name: 'Problem Solving', level: 60 }
    ];

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            {/* Profile Header */}
            <div className="bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-500 text-white rounded-3xl p-8 mb-6 shadow-2xl relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
                </div>

                <div className="relative">
                    <div className="flex items-center gap-6 mb-6">
                        <div className="relative">
                            <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center text-emerald-600 text-6xl font-bold shadow-2xl border-4 border-white">
                                {user.name[0]}
                            </div>
                            <button className="absolute bottom-0 right-0 w-10 h-10 bg-white text-emerald-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                                📷
                            </button>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-4xl font-bold mb-2">{user.name}</h2>
                            <p className="text-emerald-100 mb-3 text-lg">{user.phone}</p>
                            <div className="flex gap-2">
                                <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                                    {user.role === 'seeker' ? '🔍 Job Seeker' : '💼 Employer'}
                                </span>
                                <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                                    ⭐ Premium Member
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={() => setEditMode(!editMode)}
                            className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                        >
                            {editMode ? '💾 Save' : '✏️ Edit Profile'}
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-3xl font-bold">12</div>
                            <div className="text-sm text-emerald-100">Jobs Applied</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-3xl font-bold">3</div>
                            <div className="text-sm text-emerald-100">Interviews</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-3xl font-bold">95%</div>
                            <div className="text-sm text-emerald-100">Profile Score</div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-all cursor-pointer">
                            <div className="text-3xl font-bold">45</div>
                            <div className="text-sm text-emerald-100">Community Points</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b-2 border-gray-200 overflow-x-auto">
                {[
                    { id: 'overview', label: '📊 Overview' },
                    { id: 'achievements', label: '🏆 Achievements' },
                    { id: 'skills', label: '💪 Skills' },
                    { id: 'settings', label: '⚙️ Settings' }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-3 font-semibold whitespace-nowrap transition-all ${activeTab === tab.id
                                ? 'border-b-4 border-emerald-500 text-emerald-600'
                                : 'text-gray-600 hover:text-emerald-600'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <div className="grid md:grid-cols-3 gap-4">
                        <button className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-emerald-500 hover:shadow-lg transition-all group">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">📄</div>
                            <div className="font-bold text-lg mb-1">Resume Builder</div>
                            <div className="text-sm text-gray-600">Apna professional resume banao</div>
                        </button>
                        <button className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-emerald-500 hover:shadow-lg transition-all group">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">🎯</div>
                            <div className="font-bold text-lg mb-1">Job Preferences</div>
                            <div className="text-sm text-gray-600">Apni pasand set karo</div>
                        </button>
                        <button className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-emerald-500 hover:shadow-lg transition-all group">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">📚</div>
                            <div className="font-bold text-lg mb-1">Learning Center</div>
                            <div className="text-sm text-gray-600">Free courses aur training</div>
                        </button>
                    </div>

                    {/* Activity Timeline */}
                    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                        <h3 className="font-bold text-xl mb-4">Recent Activity 📅</h3>
                        <div className="space-y-4">
                            {[
                                { icon: '✅', text: 'Applied to Delivery Partner at Swiggy', time: '2 hours ago', color: 'emerald' },
                                { icon: '💚', text: 'Saved Security Guard job', time: '5 hours ago', color: 'yellow' },
                                { icon: '📞', text: 'Interview scheduled with G4S', time: '1 day ago', color: 'blue' },
                                { icon: '🎉', text: 'Profile completed 95%', time: '2 days ago', color: 'purple' }
                            ].map((activity, idx) => (
                                <div key={idx} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all">
                                    <div className={`w-12 h-12 bg-${activity.color}-100 rounded-full flex items-center justify-center text-2xl`}>
                                        {activity.icon}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{activity.text}</p>
                                        <p className="text-sm text-gray-500">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Achievements Tab */}
            {activeTab === 'achievements' && (
                <div>
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 mb-6 border-2 border-yellow-200">
                        <h3 className="font-bold text-lg mb-2">🏆 Achievement Score: 450 points</h3>
                        <p className="text-gray-600">Keep unlocking achievements to earn more points!</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                        {achievements.map((ach, idx) => (
                            <div
                                key={idx}
                                className={`border-2 rounded-2xl p-6 text-center transition-all ${ach.unlocked
                                        ? 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-300 hover:shadow-lg'
                                        : 'bg-gray-50 border-gray-200 opacity-60'
                                    }`}
                            >
                                <div className={`text-5xl mb-3 ${ach.unlocked ? 'animate-bounce' : 'grayscale'}`}>
                                    {ach.icon}
                                </div>
                                <h4 className="font-bold mb-2">{ach.title}</h4>
                                <p className="text-sm text-gray-600">{ach.desc}</p>
                                {ach.unlocked && (
                                    <div className="mt-3 text-emerald-600 font-semibold text-sm">✓ Unlocked!</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
                <div className="space-y-6">
                    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-xl">Your Skills 💪</h3>
                            <button className="bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-all">
                                + Add Skill
                            </button>
                        </div>
                        <div className="space-y-4">
                            {skills.map((skill, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between mb-2">
                                        <span className="font-semibold">{skill.name}</span>
                                        <span className="text-emerald-600 font-bold">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div
                                            className="bg-gradient-to-r from-emerald-500 to-green-600 h-3 rounded-full transition-all"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skill Recommendations */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
                        <h3 className="font-bold text-lg mb-4">📚 Recommended Skills to Learn</h3>
                        <div className="grid md:grid-cols-2 gap-3">
                            {['Basic English', 'Customer Service', 'Time Management', 'Computer Basics'].map((skill, idx) => (
                                <button key={idx} className="bg-white p-4 rounded-xl text-left hover:shadow-lg transition-all">
                                    <div className="font-semibold mb-1">{skill}</div>
                                    <div className="text-sm text-gray-600">Free course available</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                    <h3 className="font-bold text-xl mb-6">Settings ⚙️</h3>
                    <div className="space-y-3">
                        {[
                            { icon: '🔔', title: 'Notifications', desc: 'Manage your notification preferences' },
                            { icon: '🌐', title: 'Language', desc: 'Hindi / English' },
                            { icon: '📍', title: 'Location', desc: 'Update your preferred work location' },
                            { icon: '🔒', title: 'Privacy & Security', desc: 'Control your privacy settings' },
                            { icon: '💰', title: 'Salary Preferences', desc: 'Set your expected salary range' },
                            { icon: '⏰', title: 'Availability', desc: 'Set your working hours preference' },
                            { icon: '❓', title: 'Help & Support', desc: 'Get help or contact us' },
                            { icon: '📄', title: 'Terms & Conditions', desc: 'Read our terms and policies' }
                        ].map((setting, idx) => (
                            <button
                                key={idx}
                                className="w-full text-left px-4 py-4 hover:bg-emerald-50 rounded-xl transition-all flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-3xl group-hover:scale-110 transition-transform">{setting.icon}</span>
                                    <div>
                                        <div className="font-semibold">{setting.title}</div>
                                        <div className="text-sm text-gray-600">{setting.desc}</div>
                                    </div>
                                </div>
                                <span className="text-emerald-600 text-xl">→</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
