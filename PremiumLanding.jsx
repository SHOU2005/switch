const { useState, useEffect } = React;

window.PremiumLandingPage = ({ onGetStarted }) => {
    const [scrollY, setScrollY] = useState(0);
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [stats, setStats] = useState({ hired: 0, time: 0, companies: 0 });
    const [activeCity, setActiveCity] = useState(0);
    const [showConfetti, setShowConfetti] = useState(false);

    const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai'];

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);

        const animateStats = () => {
            let hired = 0, time = 0, companies = 0;
            const interval = setInterval(() => {
                if (hired < 5000) hired += 100;
                if (time < 18) time += 1;
                if (companies < 500) companies += 10;
                setStats({ hired, time, companies });
                if (hired >= 5000 && time >= 18 && companies >= 500) clearInterval(interval);
            }, 30);
        };
        animateStats();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveTestimonial(prev => (prev + 1) % 8);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveCity(prev => (prev + 1) % cities.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const testimonials = [
        { name: 'राजेश कुमार', role: 'Delivery Partner, Swiggy', msg: 'Bhai 2 din mein job lag gayi! Ab ghar ke paas hi kaam karta hoon. Mummy bhi khush hai 😊', rating: 5, avatar: '🧑', location: 'Delhi' },
        { name: 'प्रिया शर्मा', role: 'Retail Staff, Reliance', msg: 'Switch ne meri life badal di! Pehle interview mein hi select ho gayi. Salary bhi time pe aati hai 💰', rating: 5, avatar: '👩', location: 'Mumbai' },
        { name: 'सुरेश सिंह', role: 'Security Guard, G4S', msg: 'Ekdum mast app hai! Koi chakkar nahi, seedha HR se baat. Kal interview, parso joining! 🎉', rating: 5, avatar: '👨', location: 'Bangalore' },
        { name: 'अमित पटेल', role: 'Driver, Ola', msg: 'Pehle bahut jagah try kiya, koi response nahi. Switch pe ek hi din mein 3 calls aaye! Ab Ola mein driving kar raha hoon 🚗', rating: 5, avatar: '👨🏽', location: 'Ahmedabad' },
        { name: 'नीतू यादव', role: 'Cook, Taj Hotels', msg: 'Main housewife thi, ab hotel mein chef hoon! Switch ne confidence diya. Bahut achha platform hai 👩‍🍳', rating: 5, avatar: '👩🏻', location: 'Pune' },
        { name: 'रवि वर्मा', role: 'Office Boy, Infosys', msg: 'Bina kisi pareshani ke job mil gayi. Interview bhi online hua. Salary 15k hai, bahut khush hoon! 💼', rating: 5, avatar: '🧑🏾', location: 'Hyderabad' },
        { name: 'सोनिया देसाई', role: 'Housekeeping, Marriott', msg: 'Mujhe English nahi aati thi, lekin Switch pe Hindi mein sab samajh aa gaya. Ab 5-star hotel mein kaam karti hoon! ⭐', rating: 5, avatar: '👩🏽', location: 'Chennai' },
        { name: 'विकास शेट्टी', role: 'Construction Worker', msg: 'Daily wage se permanent job mili! Contractor bhi achha hai. Switch ko dhanyavaad! 🏗️', rating: 5, avatar: '👨🏾', location: 'Bangalore' }
    ];

    const jobCategories = [
        { icon: '🛵', title: 'Delivery Boy', desc: '₹15k-25k/month', count: '500+ jobs', popular: true },
        { icon: '🏪', title: 'Shop Assistant', desc: '₹12k-20k/month', count: '300+ jobs', popular: false },
        { icon: '🔒', title: 'Security Guard', desc: '₹14k-22k/month', count: '200+ jobs', popular: true },
        { icon: '💼', title: 'Office Boy', desc: '₹10k-18k/month', count: '150+ jobs', popular: false },
        { icon: '🍳', title: 'Cook/Chef', desc: '₹12k-25k/month', count: '180+ jobs', popular: false },
        { icon: '🏗️', title: 'Construction', desc: '₹16k-28k/month', count: '250+ jobs', popular: true },
        { icon: '🚗', title: 'Driver', desc: '₹15k-30k/month', count: '400+ jobs', popular: true },
        { icon: '🧹', title: 'Housekeeping', desc: '₹10k-15k/month', count: '120+ jobs', popular: false }
    ];

    return (
        <div className="min-h-screen bg-white overflow-hidden">
            {showConfetti && (
                <div className="fixed inset-0 pointer-events-none z-50">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-2xl animate-confetti"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: '-10%',
                                animationDelay: `${Math.random() * 2}s`
                            }}
                        >
                            {['🎉', '✨', '🎊', '⭐', '💚'][Math.floor(Math.random() * 5)]}
                        </div>
                    ))}
                </div>
            )}

            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 -left-40 w-80 h-80 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-0 -right-40 w-80 h-80 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-40 left-20 w-80 h-80 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all">
                            S
                        </div>
                        <span className="font-extrabold text-2xl bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                            Switch
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Features</a>
                        <a href="#jobs" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Jobs</a>
                        <a href="#testimonials" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Reviews</a>
                        <button
                            onClick={() => {
                                setShowConfetti(true);
                                setTimeout(() => setShowConfetti(false), 3000);
                                onGetStarted();
                            }}
                            className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all animate-pulse"
                        >
                            Free Join Karo! 🚀
                        </button>
                    </div>
                </div>
            </nav>

            <div className="relative min-h-screen flex items-center justify-center pt-20">
                <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                    <div className="inline-block mb-8 animate-bounce-slow">
                        <div className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl flex items-center gap-2">
                            <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                            🔥 {cities[activeCity]} mein abhi {Math.floor(Math.random() * 50) + 20}+ jobs available!
                        </div>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
                        <span className="block text-gray-900 animate-slide-up">Ghar Ke Paas Job,</span>
                        <span className="block bg-gradient-to-r from-emerald-500 via-green-600 to-emerald-600 bg-clip-text text-transparent animate-slide-up animation-delay-200">
                            Ek Call Mein! ☎️
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fade-in animation-delay-400">
                        <span className="font-bold text-emerald-600">No Resume. No Fees. No Tension!</span><br />
                        Bas phone number dalo, OTP verify karo aur job dhundo 💼
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in animation-delay-500">
                        <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            <span className="text-sm font-semibold">100% Free</span>
                        </div>
                        <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            <span className="text-sm font-semibold">Verified Companies</span>
                        </div>
                        <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            <span className="text-sm font-semibold">Hindi Support</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in animation-delay-600">
                        <button
                            onClick={() => {
                                setShowConfetti(true);
                                setTimeout(() => setShowConfetti(false), 3000);
                                onGetStarted();
                            }}
                            className="group relative bg-gradient-to-r from-emerald-500 to-green-600 text-white px-12 py-6 rounded-2xl text-2xl font-bold shadow-2xl hover:shadow-emerald-500/50 transition-all hover:scale-110"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                🚀 Abhi Join Karo - FREE!
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </button>
                        <a
                            href="tel:+918037565248"
                            className="bg-white border-2 border-emerald-500 text-emerald-600 px-12 py-6 rounded-2xl text-2xl font-bold hover:bg-emerald-50 transition-all hover:shadow-xl flex items-center gap-2 justify-center"
                        >
                            📞 Call Karo: 8037565248
                        </a>
                    </div>

                    <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in animation-delay-800">
                        {[
                            { value: stats.hired + '+', label: 'Log Hired', icon: '👥', subtext: 'Aur badh rahe hain!' },
                            { value: stats.time + ' घंटे', label: 'Mein Job Mil Jaati Hai', icon: '⚡', subtext: 'Super fast!' },
                            { value: stats.companies + '+', label: 'Trusted Companies', icon: '🏢', subtext: 'Sab verified!' }
                        ].map((stat, idx) => (
                            <div key={idx} className="group relative bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-4 cursor-pointer">
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-500 opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity"></div>
                                <div className="text-4xl mb-2 group-hover:scale-125 transition-transform">{stat.icon}</div>
                                <div className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-800 font-bold mb-1">{stat.label}</div>
                                <div className="text-xs text-gray-500">{stat.subtext}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="absolute top-1/4 left-10 animate-float">
                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl shadow-2xl flex items-center justify-center text-3xl hover:scale-125 transition-transform cursor-pointer">
                        💼
                    </div>
                </div>
                <div className="absolute top-1/3 right-10 animate-float animation-delay-2000">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-125 transition-transform cursor-pointer">
                        ✅
                    </div>
                </div>
                <div className="absolute bottom-1/4 left-1/4 animate-float animation-delay-1000">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full shadow-2xl flex items-center justify-center text-xl hover:scale-125 transition-transform cursor-pointer">
                        💰
                    </div>
                </div>
            </div>

            <div id="jobs" className="py-32 bg-gradient-to-b from-gray-50 to-white relative">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                        Kaunsi Job Chahiye? 🤔
                    </h2>
                    <p className="text-center text-xl text-gray-600 mb-16">Apni pasand ki job select karo!</p>

                    <div className="grid md:grid-cols-4 gap-6">
                        {jobCategories.map((cat, idx) => (
                            <div
                                key={idx}
                                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-emerald-500"
                            >
                                {cat.popular && (
                                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-3 py-1 rounded-full font-bold animate-bounce">
                                        🔥 HOT
                                    </div>
                                )}
                                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">{cat.icon}</div>
                                <h3 className="font-bold text-lg mb-2">{cat.title}</h3>
                                <p className="text-emerald-600 font-bold mb-1">{cat.desc}</p>
                                <p className="text-sm text-gray-500">{cat.count}</p>
                                <button className="mt-4 w-full bg-emerald-50 text-emerald-600 py-2 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                    Dekho Jobs →
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div id="testimonials" className="py-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
                <div className="max-w-5xl mx-auto px-4 relative z-10">
                    <h2 className="text-5xl font-black text-center mb-4 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                        Asli Log, Asli Kahaniyan! 💬
                    </h2>
                    <p className="text-center text-xl text-gray-600 mb-16">Dekho kya kehte hain Switch users!</p>

                    <div className="relative h-96">
                        {testimonials.map((test, idx) => (
                            <div
                                key={idx}
                                className={`absolute inset-0 transition-all duration-500 ${idx === activeTestimonial
                                    ? 'opacity-100 scale-100'
                                    : 'opacity-0 scale-95 pointer-events-none'
                                    }`}
                            >
                                <div className="bg-white rounded-3xl p-12 shadow-2xl max-w-3xl mx-auto border-2 border-emerald-100">
                                    <div className="flex gap-2 mb-6">
                                        {[...Array(test.rating)].map((_, i) => (
                                            <span key={i} className="text-3xl animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>⭐</span>
                                        ))}
                                    </div>
                                    <p className="text-2xl text-gray-700 mb-8 italic leading-relaxed font-medium">
                                        "{test.msg}"
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-3xl shadow-lg">
                                                {test.avatar}
                                            </div>
                                            <div>
                                                <div className="font-bold text-xl text-gray-900">{test.name}</div>
                                                <div className="text-gray-600">{test.role}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm text-gray-500">📍 {test.location}</div>
                                            <div className="text-xs text-emerald-600 font-semibold">✓ Verified User</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center gap-3 mt-8">
                        {testimonials.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveTestimonial(idx)}
                                className={`h-3 rounded-full transition-all ${idx === activeTestimonial
                                    ? 'w-12 bg-emerald-600'
                                    : 'w-3 bg-gray-300 hover:bg-emerald-400'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="py-32 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-black mb-6 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                        Toh Fir Der Kis Baat Ki? 🚀
                    </h2>
                    <p className="text-2xl text-gray-600 mb-8">
                        Apni dream job sirf ek click door hai!
                    </p>
                    <p className="text-lg text-gray-500 mb-12">
                        ✓ Koi paisa nahi lagta  ✓ Koi documents nahi chahiye  ✓ Seedha HR se baat
                    </p>
                    <button
                        onClick={() => {
                            setShowConfetti(true);
                            setTimeout(() => setShowConfetti(false), 3000);
                            onGetStarted();
                        }}
                        className="group relative bg-gradient-to-r from-emerald-500 to-green-600 text-white px-16 py-6 rounded-2xl text-2xl font-bold shadow-2xl hover:shadow-emerald-500/50 transition-all hover:scale-110 animate-pulse"
                    >
                        <span className="relative z-10">Abhi Join Karo - Bilkul FREE! ✨</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </button>
                </div>
            </div>

            {/* Floating Call Widget - Jyoti */}
            <div className="fixed bottom-8 right-8 z-50 animate-slide-up">
                <a
                    href="tel:+918037565248"
                    className="group block bg-white rounded-3xl shadow-2xl hover:shadow-emerald-500/50 transition-all hover:scale-105 overflow-hidden border-2 border-emerald-200"
                >
                    <div className="p-4 bg-gradient-to-r from-emerald-500 to-green-600">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl">
                                    👩🏻
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                            </div>
                            <div className="text-white">
                                <div className="font-bold text-sm">Jyoti</div>
                                <div className="text-xs text-emerald-100">Switch</div>
                                <div className="flex items-center gap-1 text-xs">
                                    <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                                    <span className="text-emerald-100">Online</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-white">
                        <p className="text-sm text-gray-700 mb-3">
                            Hi! Main Jyoti 👋 Call karo, 2 min mein aapke area ki jobs batati hun!
                        </p>
                        <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-xl font-bold group-hover:shadow-lg transition-all">
                            <span className="text-xl">📞</span>
                            <span>Call Karo</span>
                        </div>
                    </div>
                </a>
            </div>

            <style jsx>{`
                @keyframes blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(30px, -50px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); } }
                @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
                @keyframes slide-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
                @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
                @keyframes confetti { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(360deg); opacity: 0; } }
                .animate-blob { animation: blob 7s infinite; }
                .animate-float { animation: float 3s ease-in-out infinite; }
                .animate-slide-up { animation: slide-up 0.8s ease-out; }
                .animate-fade-in { animation: fade-in 1s ease-out; }
                .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
                .animate-confetti { animation: confetti 3s linear forwards; }
                .animation-delay-200 { animation-delay: 0.2s; }
                .animation-delay-400 { animation-delay: 0.4s; }
                .animation-delay-500 { animation-delay: 0.5s; }
                .animation-delay-600 { animation-delay: 0.6s; }
                .animation-delay-800 { animation-delay: 0.8s; }
                .animation-delay-1000 { animation-delay: 1s; }
                .animation-delay-2000 { animation-delay: 2s; }
                .animation-delay-4000 { animation-delay: 4s; }
            `}</style>
        </div>
    );
};
