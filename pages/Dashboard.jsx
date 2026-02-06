const { useState, useEffect } = React;

window.DashboardPage = () => {
    const [posts, setPosts] = useState([]);
    const [isModalOpen, setModalOpen] = useState(false);

    const refresh = () => {
        fetch(`${API_BASE}/jobs`)
            .then(res => res.json())
            .then(setPosts);
    };

    useEffect(() => refresh(), []);

    const handlePost = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const payload = {
            title: formData.get('title'),
            company: formData.get('company'),
            loc: formData.get('loc'),
            pay: formData.get('pay'),
            type: formData.get('type'),
            phone: '9199999999',
            lat: 0, lng: 0
        };

        fetch(`${API_BASE}/jobs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).then(() => {
            alert('Job Posted!');
            setModalOpen(false);
            refresh();
        });
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
                    <p className="text-gray-500">Manage your listings and applicants</p>
                </div>
                <Button onClick={() => setModalOpen(true)}>+ Post New Job</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {posts.map(post => (
                    <div key={post.id} className="bg-white p-4 rounded-lg border border-gray-200 flex justify-between items-center">
                        <div>
                            <h4 className="font-bold">{post.title}</h4>
                            <p className="text-sm text-gray-500">{post.company} • {post.loc}</p>
                        </div>
                        <span className="text-sm font-medium bg-gray-100 px-2 py-1 rounded">{post.pay}</span>
                    </div>
                ))}
            </div>

            {/* Modal Overlay */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <Card className="w-full max-w-md animate-pop">
                        <h2 className="text-xl font-bold mb-4">Post a New Job</h2>
                        <form onSubmit={handlePost} className="flex flex-col gap-4">
                            <input name="title" placeholder="Job Title" required className="p-2 border rounded" />
                            <input name="company" placeholder="Company Name" required className="p-2 border rounded" />
                            <input name="loc" placeholder="Location" required className="p-2 border rounded" />
                            <input name="pay" placeholder="Salary (e.g. 15k)" required className="p-2 border rounded" />
                            <select name="type" className="p-2 border rounded">
                                <option value="Delivery">Delivery</option>
                                <option value="Retail">Retail</option>
                                <option value="Security">Security</option>
                                <option value="Office">Office</option>
                            </select>
                            <div className="flex gap-2 mt-2">
                                <Button type="button" variant="outline" className="w-full" onClick={() => setModalOpen(false)}>Cancel</Button>
                                <Button type="submit" className="w-full">Post Job</Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    );
};
