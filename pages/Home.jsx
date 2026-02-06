const API_BASE = "http://127.0.0.1:8000";
const { useState, useEffect } = React;

window.HomePage = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE}/jobs`)
            .then(res => res.json())
            .then(data => { setJobs(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="pb-20">
            {/* Hero */}
            <div className="bg-blue-600 text-white py-16 px-4 text-center">
                <h1 className="text-4xl font-extrabold mb-4">Local Jobs, <span className="text-blue-200">Simplified.</span></h1>
                <p className="text-lg opacity-90 max-w-xl mx-auto">
                    Find blue-collar jobs near you instantly. No resume, no fees. Just call and join.
                </p>
            </div>

            {/* Job List */}
            <div className="max-w-5xl mx-auto px-4 mt-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Latest Openings</h2>
                {loading ? (
                    <div className="text-center py-20 text-gray-500">Loading jobs...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map(job => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
