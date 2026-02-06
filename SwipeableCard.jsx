const { useState } = React;

window.SwipeableJobCard = ({ job, onSwipe }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });

    const handleStart = (clientX, clientY) => {
        setIsDragging(true);
        setStartPos({ x: clientX - position.x, y: clientY - position.y });
    };

    const handleMove = (clientX, clientY) => {
        if (!isDragging) return;
        setPosition({
            x: clientX - startPos.x,
            y: clientY - startPos.y
        });
    };

    const handleEnd = () => {
        setIsDragging(false);
        if (Math.abs(position.x) > 100) {
            onSwipe(position.x > 0 ? 'right' : 'left', job);
        }
        setPosition({ x: 0, y: 0 });
    };

    const rotation = position.x / 20;
    const opacity = 1 - Math.abs(position.x) / 300;

    return (
        <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-80 touch-none cursor-grab active:cursor-grabbing"
            style={{
                transform: `translateX(${position.x}px) translateY(${position.y}px) rotate(${rotation}deg)`,
                opacity: opacity,
                transition: isDragging ? 'none' : 'all 0.3s ease'
            }}
            onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
            onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
            onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
            onTouchEnd={handleEnd}
        >
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-3xl p-6 shadow-2xl text-white">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                            <span className="text-2xl">🛵</span>
                        </div>
                        <div>
                            <div className="text-xs bg-orange-500 px-2 py-0.5 rounded-full inline-block mb-1">FEATURED</div>
                            <div className="text-sm opacity-90">{job.type}</div>
                        </div>
                    </div>
                    <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-bold">URGENT</span>
                </div>

                {/* Job Title */}
                <h2 className="text-2xl font-bold mb-2">{job.title}</h2>

                {/* Salary */}
                <div className="text-3xl font-extrabold mb-4">
                    ₹ {job.pay.split('-')[0]} <span className="text-lg">-{job.pay.split('-')[1]}/month</span>
                </div>

                {/* Location & Timing */}
                <div className="bg-white/20 rounded-xl p-3 mb-4 backdrop-blur-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <span>📍</span>
                        <span className="text-sm">{job.loc}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span>⏰</span>
                        <span className="text-sm">24 hours</span>
                    </div>
                </div>

                {/* Requirements */}
                <div className="mb-4">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <span>📋</span> Requirements
                    </h3>
                    <div className="space-y-1 text-sm">
                        <div className="flex gap-2"><span>•</span> Bike/Scooter</div>
                        <div className="flex gap-2"><span>•</span> Aadhar Card</div>
                    </div>
                </div>

                {/* Benefits */}
                <div className="mb-4">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <span>🎁</span> Benefits
                    </h3>
                    <div className="space-y-1 text-sm">
                        <div className="flex gap-2"><span>•</span> Fuel allowance ₹2,000</div>
                        <div className="flex gap-2"><span>•</span> Insurance coverage</div>
                        <div className="flex gap-2"><span>•</span> Weekly payouts</div>
                        <div className="flex gap-2"><span>•</span> Flexible hours</div>
                    </div>
                </div>

                {/* Progress */}
                <div className="text-center text-sm opacity-75">
                    You're on <span className="font-bold">1/7</span>
                </div>
            </div>

            {/* Swipe Indicators */}
            {position.x < -50 && (
                <div className="absolute top-1/2 left-4 -translate-y-1/2 text-6xl">❌</div>
            )}
            {position.x > 50 && (
                <div className="absolute top-1/2 right-4 -translate-y-1/2 text-6xl">✅</div>
            )}
        </div>
    );
};
