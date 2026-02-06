window.LandingPage = ({ onGetStarted }) => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-teal-500 via-teal-600 to-blue-600 text-white">
                <div className="max-w-6xl mx-auto px-4 py-20">
                    <div className="text-center">
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            🎉 5000+ लोग पहले ही नौकरी पा चुके हैं
                        </div>

                        <h1 className="text-6xl font-extrabold mb-6 leading-tight">
                            Ghar Ke Paas Job,<br />
                            <span className="text-yellow-300">Ek Call Mein</span>
                        </h1>

                        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                            भारत का सबसे तेज़ और आसान job platform। कोई resume नहीं, कोई fees नहीं।<br />
                            बस call करो और कल से काम शुरू करो!
                        </p>

                        <div className="flex gap-4 justify-center mb-12">
                            <button
                                onClick={onGetStarted}
                                className="bg-white text-teal-600 px-8 py-4 rounded-xl text-lg font-bold shadow-2xl hover:scale-105 transition-transform"
                            >
                                🚀 अभी शुरू करें
                            </button>
                            <button className="bg-teal-700 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-teal-800 transition-colors">
                                📞 Call: 1800-123-4567
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                                <div className="text-4xl font-extrabold mb-2">5000+</div>
                                <div className="text-sm opacity-90">Jobs Filled</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                                <div className="text-4xl font-extrabold mb-2">18hrs</div>
                                <div className="text-sm opacity-90">Avg. Hiring Time</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                                <div className="text-4xl font-extrabold mb-2">500+</div>
                                <div className="text-sm opacity-90">Companies</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* How It Works */}
            <div className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-4">कैसे काम करता है?</h2>
                    <p className="text-center text-gray-600 mb-12">सिर्फ 3 आसान steps में नौकरी पाएं</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                            <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                                📱
                            </div>
                            <h3 className="text-xl font-bold mb-3">1. Sign Up करें</h3>
                            <p className="text-gray-600">अपना mobile number डालें और OTP verify करें। बस 30 seconds!</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                                🔍
                            </div>
                            <h3 className="text-xl font-bold mb-3">2. Jobs Browse करें</h3>
                            <p className="text-gray-600">अपने area की jobs देखें। Swipe करें और apply करें।</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                                ✅
                            </div>
                            <h3 className="text-xl font-bold mb-3">3. HR से बात करें</h3>
                            <p className="text-gray-600">HR directly आपको call करेगा। Interview लें और join करें!</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Job Categories */}
            <div className="py-20">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">किस तरह की Jobs?</h2>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: '🛵', title: 'Delivery', desc: '₹15k-25k/month' },
                            { icon: '🏪', title: 'Retail', desc: '₹12k-20k/month' },
                            { icon: '🔒', title: 'Security', desc: '₹14k-22k/month' },
                            { icon: '💼', title: 'Office', desc: '₹18k-30k/month' },
                            { icon: '🍳', title: 'Cook', desc: '₹10k-18k/month' },
                            { icon: '🏗️', title: 'Construction', desc: '₹16k-28k/month' },
                            { icon: '🚗', title: 'Driver', desc: '₹15k-25k/month' },
                            { icon: '🧹', title: 'Housekeeping', desc: '₹10k-15k/month' }
                        ].map((cat, idx) => (
                            <div key={idx} className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow cursor-pointer">
                                <div className="text-4xl mb-3">{cat.icon}</div>
                                <h3 className="font-bold text-lg mb-1">{cat.title}</h3>
                                <p className="text-sm text-gray-600">{cat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">क्यों Switch?</h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                                ⚡
                            </div>
                            <div>
                                <h3 className="font-bold text-xl mb-2">Super Fast</h3>
                                <p className="text-gray-600">औसतन 18 घंटे में job confirmation। कोई लंबा wait नहीं!</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                                🎯
                            </div>
                            <div>
                                <h3 className="font-bold text-xl mb-2">Local Jobs</h3>
                                <p className="text-gray-600">आपके घर के पास की jobs। कम travel, ज्यादा time family के साथ।</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                                💰
                            </div>
                            <div>
                                <h3 className="font-bold text-xl mb-2">100% Free</h3>
                                <p className="text-gray-600">कोई hidden charges नहीं। Job seekers के लिए बिल्कुल मुफ्त!</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                                🛡️
                            </div>
                            <div>
                                <h3 className="font-bold text-xl mb-2">Verified Companies</h3>
                                <p className="text-gray-600">सभी companies verified हैं। Safe और secure jobs।</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="py-20">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-4">लोग क्या कहते हैं?</h2>
                    <p className="text-center text-gray-600 mb-12">Real stories from real people</p>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { name: 'Rajesh Kumar', role: 'Delivery Partner', msg: '2 दिन में job मिल गई! अब मैं अपने घर के पास ही काम करता हूं। बहुत अच्छा experience रहा।', rating: 5 },
                            { name: 'Priya Sharma', role: 'Retail Staff', msg: 'Switch की वजह से मुझे एक अच्छी company में job मिली। Salary भी time पर मिलती है।', rating: 5 },
                            { name: 'Suresh Singh', role: 'Security Guard', msg: 'बहुत easy process है। कोई झंझट नहीं। Direct HR से बात हो गई और अगले दिन joining!', rating: 5 }
                        ].map((test, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg">
                                <div className="flex gap-1 mb-3">
                                    {[...Array(test.rating)].map((_, i) => (
                                        <span key={i} className="text-yellow-400">⭐</span>
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-4 italic">"{test.msg}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                                        {test.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold">{test.name}</div>
                                        <div className="text-sm text-gray-500">{test.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-20 bg-gradient-to-br from-teal-600 to-blue-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-4">Ready to Start?</h2>
                    <p className="text-xl mb-8 opacity-90">अपनी dream job सिर्फ एक click दूर है!</p>
                    <button
                        onClick={onGetStarted}
                        className="bg-white text-teal-600 px-12 py-5 rounded-xl text-xl font-bold shadow-2xl hover:scale-105 transition-transform"
                    >
                        🚀 Sign Up Now - It's Free!
                    </button>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center font-bold">S</div>
                                <span className="font-bold text-lg">Switch</span>
                            </div>
                            <p className="text-gray-400 text-sm">Ghar ke paas job, ek call mein.</p>
                        </div>

                        <div>
                            <h3 className="font-bold mb-4">For Job Seekers</h3>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>Browse Jobs</li>
                                <li>How It Works</li>
                                <li>Success Stories</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-bold mb-4">For Employers</h3>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>Post a Job</li>
                                <li>Pricing</li>
                                <li>Dashboard</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-bold mb-4">Contact</h3>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>📞 1800-123-4567</li>
                                <li>📧 help@switch.com</li>
                                <li>📍 Delhi, India</li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                        © 2026 Switch. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};
