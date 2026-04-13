'use client';

import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface InputBoxProps {
    onSearch: (topic: string) => void;
    isLoading: boolean;
}

export const InputBox: React.FC<InputBoxProps> = ({ onSearch, isLoading }) => {
    const [topic, setTopic] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (topic.trim()) {
            onSearch(topic);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-12">
            <div className="relative group">
                <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter a topic (e.g., student stress, rural education)"
                    className="w-full px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 shadow-xl"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading || !topic.trim()}
                    className="absolute right-2 top-2 bottom-2 px-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800/50 text-white rounded-xl transition-all duration-300 flex items-center gap-2"
                >
                    {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <>
                            <Search className="w-5 h-5" />
                            <span>Reveal</span>
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};
