const { useState } = React;

window.AuthModal = ({ onClose, onSuccess }) => {
    const [mode, setMode] = useState('login');
    const [step, setStep] = useState(1);
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('seeker');

    const handleSendOTP = () => {
        if (phone.length === 10) {
            alert(`OTP sent to ${phone}!`);
            setStep(2);
        }
    };

    const handleVerifyOTP = () => {
        if (otp === '1234') {
            if (mode === 'signup') {
                setStep(3);
            } else {
                onSuccess({ phone, name: 'User', role: 'seeker' });
            }
        } else {
            alert('Invalid OTP! Try 1234');
        }
    };

    const handleCompleteSignup = () => {
        onSuccess({ phone, name, role });
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-pop">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
                >
                    ×
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                        S
                    </div>
                    <h2 className="text-2xl font-bold mb-2">
                        {mode === 'login' ? 'Welcome Back!' : 'Create Account'}
                    </h2>
                    <p className="text-gray-600">
                        {mode === 'login' ? 'Login to continue' : 'Sign up to get started'}
                    </p>
                </div>

                {/* Step 1: Phone Number */}
                {step === 1 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Mobile Number</label>
                            <div className="flex gap-2">
                                <div className="bg-gray-100 px-4 py-3 rounded-lg font-medium">+91</div>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value.slice(0, 10))}
                                    placeholder="9876543210"
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleSendOTP}
                            disabled={phone.length !== 10}
                            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                        >
                            Send OTP
                        </button>

                        <div className="text-center text-sm">
                            {mode === 'login' ? (
                                <span>
                                    Don't have an account?{' '}
                                    <button onClick={() => setMode('signup')} className="text-emerald-600 font-semibold">
                                        Sign Up
                                    </button>
                                </span>
                            ) : (
                                <span>
                                    Already have an account?{' '}
                                    <button onClick={() => setMode('login')} className="text-emerald-600 font-semibold">
                                        Login
                                    </button>
                                </span>
                            )}
                        </div>
                    </div>
                )}

                {/* Step 2: OTP Verification */}
                {step === 2 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Enter OTP</label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.slice(0, 4))}
                                placeholder="1234"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                            <p className="text-sm text-gray-500 mt-2">
                                OTP sent to +91 {phone}
                            </p>
                        </div>

                        <button
                            onClick={handleVerifyOTP}
                            disabled={otp.length !== 4}
                            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                        >
                            Verify OTP
                        </button>

                        <button
                            onClick={() => setStep(1)}
                            className="w-full text-emerald-600 py-2 text-sm font-semibold"
                        >
                            ← Change Number
                        </button>
                    </div>
                )}

                {/* Step 3: Additional Details */}
                {step === 3 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Your Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">I am a</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setRole('seeker')}
                                    className={`py-3 rounded-lg font-semibold border-2 transition-colors ${role === 'seeker'
                                            ? 'bg-emerald-50 border-emerald-600 text-emerald-600'
                                            : 'border-gray-300 text-gray-600'
                                        }`}
                                >
                                    🔍 Job Seeker
                                </button>
                                <button
                                    onClick={() => setRole('employer')}
                                    className={`py-3 rounded-lg font-semibold border-2 transition-colors ${role === 'employer'
                                            ? 'bg-emerald-50 border-emerald-600 text-emerald-600'
                                            : 'border-gray-300 text-gray-600'
                                        }`}
                                >
                                    💼 Employer
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleCompleteSignup}
                            disabled={!name}
                            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                        >
                            Complete Signup
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
