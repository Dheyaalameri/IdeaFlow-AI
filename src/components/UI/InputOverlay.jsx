import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useMindMap } from '../../context/MindMapContext';

const InputOverlay = () => {
    const [topic, setTopic] = useState('');
    const { createMap, loading } = useMindMap();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (topic.trim()) {
            createMap(topic);
        }
    };

    return (
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
            <form onSubmit={handleSubmit} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-xl blur opacity-25 group-hover:opacity-60 transition duration-1000"></div>
                <div className="relative flex items-center bg-black/60 backdrop-blur-xl border border-glass-border rounded-xl p-2 shadow-2xl">
                    <Search className="w-6 h-6 text-gray-400 ml-2" />
                    <input
                        type="text"
                        className="flex-1 bg-transparent border-none outline-none text-white px-4 py-2 placeholder-gray-500 font-medium"
                        placeholder="Explore the universe of..."
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Scanning...' : 'Generate'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InputOverlay;
