const { useState } = React;

window.EnhancedCommunityPage = () => {
    const [activeTab, setActiveTab] = useState('feed');
    const [newPost, setNewPost] = useState('');
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'Rajesh K.',
            role: 'Delivery Partner',
            content: 'Bhai log! Swiggy mein joining ho gayi! Pehli salary aa gayi 🎉 Thanks Switch!',
            likes: 45,
            comments: 12,
            time: '2h ago',
            verified: true,
            image: null,
            type: 'success'
        },
        {
            id: 2,
            author: 'Priya S.',
            role: 'Retail Staff',
            content: 'Interview tips chahiye... Kal Reliance mein interview hai 😰 Koi help kar sakta hai?',
            likes: 12,
            comments: 8,
            time: '5h ago',
            verified: false,
            type: 'question'
        },
        {
            id: 3,
            author: 'Amit P.',
            role: 'Security Guard',
            content: 'G4S mein kaam karta hoon. Salary time pe aati hai. Recommend karta hoon! 👍',
            likes: 28,
            comments: 5,
            time: '1d ago',
            verified: true,
            type: 'review'
        },
        {
            id: 4,
            author: 'Neetu Y.',
            role: 'Cook',
            content: 'Housewife se chef ban gayi! Switch ne life badal di. Kisi ko bhi confidence chahiye toh message karo 💪',
            likes: 67,
            comments: 23,
            time: '3h ago',
            verified: true,
            type: 'success'
        }
    ]);

    const [polls] = useState([
        {
            id: 1,
            question: 'Aapko sabse zyada kaunsa benefit chahiye?',
            options: [
                { text: 'PF/ESI', votes: 45 },
                { text: 'Free Transport', votes: 32 },
                { text: 'Food Allowance', votes: 28 },
                { text: 'Overtime Pay', votes: 51 }
            ]
        }
    ]);

    const handleLike = (postId) => {
        setPosts(posts.map(post =>
            post.id === postId
                ? { ...post, likes: post.likes + 1 }
                : post
        ));
    };

    const handlePost = () => {
        if (newPost.trim()) {
            const post = {
                id: posts.length + 1,
                author: 'You',
                role: 'Job Seeker',
                content: newPost,
                likes: 0,
                comments: 0,
                time: 'Just now',
                verified: false,
                type: 'general'
            };
            setPosts([post, ...posts]);
            setNewPost('');
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2">Community 💬</h2>
                <p className="text-gray-600">Connect karo, seekho, aur share karo!</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b-2 border-gray-200">
                {[
                    { id: 'feed', label: '📰 Feed', icon: '📰' },
                    { id: 'success', label: '🎉 Success Stories', icon: '🎉' },
                    { id: 'polls', label: '📊 Polls', icon: '📊' },
                    { id: 'tips', label: '💡 Tips', icon: '💡' }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-3 font-semibold transition-all ${activeTab === tab.id
                                ? 'border-b-4 border-emerald-500 text-emerald-600'
                                : 'text-gray-600 hover:text-emerald-600'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Feed Tab */}
            {activeTab === 'feed' && (
                <>
                    {/* Post Input */}
                    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 mb-8 shadow-lg">
                        <textarea
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            placeholder="Apna experience share karo... 💭 Koi question? Koi tip?"
                            className="w-full p-4 border-2 border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            rows="3"
                        />
                        <div className="flex justify-between items-center mt-4">
                            <div className="flex gap-3">
                                <button className="text-2xl hover:scale-125 transition-transform" title="Add Photo">📷</button>
                                <button className="text-2xl hover:scale-125 transition-transform" title="Add Emoji">😊</button>
                                <button className="text-2xl hover:scale-125 transition-transform" title="Create Poll">📊</button>
                            </div>
                            <button
                                onClick={handlePost}
                                className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50"
                                disabled={!newPost.trim()}
                            >
                                Post Karo
                            </button>
                        </div>
                    </div>

                    {/* Posts */}
                    <div className="space-y-6">
                        {posts.map(post => (
                            <div key={post.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all">
                                {/* Post Type Badge */}
                                {post.type === 'success' && (
                                    <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold mb-3">
                                        🎉 Success Story
                                    </div>
                                )}
                                {post.type === 'question' && (
                                    <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-3">
                                        ❓ Question
                                    </div>
                                )}

                                {/* Author Info */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                        {post.author[0]}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <div className="font-bold text-lg">{post.author}</div>
                                            {post.verified && <span className="text-emerald-500 text-xl" title="Verified User">✓</span>}
                                        </div>
                                        <div className="text-sm text-gray-500">{post.role} • {post.time}</div>
                                    </div>
                                </div>

                                {/* Content */}
                                <p className="text-gray-800 mb-4 text-lg leading-relaxed">{post.content}</p>

                                {/* Engagement */}
                                <div className="flex gap-6 text-gray-600 border-t border-gray-200 pt-4">
                                    <button
                                        onClick={() => handleLike(post.id)}
                                        className="flex items-center gap-2 hover:text-red-600 transition-colors group"
                                    >
                                        <span className="text-xl group-hover:scale-125 transition-transform">❤️</span>
                                        <span className="font-semibold">{post.likes}</span>
                                    </button>
                                    <button className="flex items-center gap-2 hover:text-blue-600 transition-colors group">
                                        <span className="text-xl group-hover:scale-125 transition-transform">💬</span>
                                        <span className="font-semibold">{post.comments}</span>
                                    </button>
                                    <button className="flex items-center gap-2 hover:text-green-600 transition-colors group">
                                        <span className="text-xl group-hover:scale-125 transition-transform">🔗</span>
                                        <span className="font-semibold">Share</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Success Stories Tab */}
            {activeTab === 'success' && (
                <div className="space-y-6">
                    {posts.filter(p => p.type === 'success').map(post => (
                        <div key={post.id} className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                                    {post.author[0]}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <div className="font-bold text-xl">{post.author}</div>
                                        <span className="text-emerald-500 text-2xl">✓</span>
                                    </div>
                                    <div className="text-sm text-gray-600">{post.role}</div>
                                </div>
                                <div className="text-4xl">🎉</div>
                            </div>
                            <p className="text-gray-800 text-lg mb-4 leading-relaxed">{post.content}</p>
                            <div className="flex gap-4">
                                <span className="text-sm text-gray-600">❤️ {post.likes} likes</span>
                                <span className="text-sm text-gray-600">💬 {post.comments} comments</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Polls Tab */}
            {activeTab === 'polls' && (
                <div className="space-y-6">
                    {polls.map(poll => (
                        <div key={poll.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                            <h3 className="font-bold text-xl mb-4">{poll.question}</h3>
                            <div className="space-y-3">
                                {poll.options.map((option, idx) => {
                                    const total = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
                                    const percentage = Math.round((option.votes / total) * 100);
                                    return (
                                        <button
                                            key={idx}
                                            className="w-full text-left p-4 rounded-xl border-2 border-gray-200 hover:border-emerald-500 transition-all relative overflow-hidden"
                                        >
                                            <div
                                                className="absolute inset-0 bg-emerald-100 transition-all"
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                            <div className="relative flex justify-between items-center">
                                                <span className="font-semibold">{option.text}</span>
                                                <span className="text-emerald-600 font-bold">{percentage}%</span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                            <p className="text-sm text-gray-500 mt-4">
                                {poll.options.reduce((sum, opt) => sum + opt.votes, 0)} votes
                            </p>
                        </div>
                    ))}
                </div>
            )}

            {/* Tips Tab */}
            {activeTab === 'tips' && (
                <div className="grid md:grid-cols-2 gap-6">
                    {[
                        {
                            icon: '💼',
                            title: 'Resume Tips',
                            tips: ['Simple aur clear rakho', 'Galtiyan check karo', 'Contact details sahi ho']
                        },
                        {
                            icon: '📞',
                            title: 'Interview Tips',
                            tips: ['Punctual raho', 'Confident bano', 'Questions poocho']
                        },
                        {
                            icon: '💰',
                            title: 'Salary Negotiation',
                            tips: ['Market rate jaano', 'Polite raho', 'Benefits bhi discuss karo']
                        },
                        {
                            icon: '🎯',
                            title: 'Job Search Tips',
                            tips: ['Daily apply karo', 'Multiple platforms use karo', 'Network banao']
                        }
                    ].map((section, idx) => (
                        <div key={idx} className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all">
                            <div className="text-4xl mb-3">{section.icon}</div>
                            <h3 className="font-bold text-lg mb-3">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.tips.map((tip, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="text-emerald-500 mt-1">✓</span>
                                        <span className="text-gray-700">{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
