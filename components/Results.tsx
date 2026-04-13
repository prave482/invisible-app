'use client';

import React from 'react';
import { ProblemCard } from './ProblemCard';

interface ResultsProps {
    data: {
        topic: string;
        hidden_problems: Array<{
            title: string;
            description: string;
            why_ignored: string;
            affected_group: string;
            impact: string;
            solutions: string[];
        }>;
    };
}

export const Results: React.FC<ResultsProps> = ({ data }) => {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-white">
                    Insights for <span className="text-purple-400">"{data.topic}"</span>
                </h2>
                <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white/50 uppercase tracking-widest">
                    {data.hidden_problems.length} Problems Found
                </span>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {data.hidden_problems.map((problem, index) => (
                    <ProblemCard key={index} problem={problem} index={index} />
                ))}
            </div>
        </div>
    );
};
