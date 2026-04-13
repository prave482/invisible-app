'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Users, Zap, CheckCircle2 } from 'lucide-react';

interface ProblemCardProps {
    problem: {
        title: string;
        description: string;
        why_ignored: string;
        affected_group: string;
        impact: string;
        solutions: string[];
    };
    index: number;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({ problem, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl hover:border-white/20 transition-all duration-300 group"
        >
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                {problem.title}
            </h3>

            <p className="text-white/80 mb-6 leading-relaxed">
                {problem.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                        <div>
                            <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-1">Why Ignored</p>
                            <p className="text-white/70 text-sm">{problem.why_ignored}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Users className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                        <div>
                            <p className="text-blue-400 font-semibold text-sm uppercase tracking-wider mb-1">Affected Group</p>
                            <p className="text-white/70 text-sm">{problem.affected_group}</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-rose-400 mt-1 flex-shrink-0" />
                        <div>
                            <p className="text-rose-400 font-semibold text-sm uppercase tracking-wider mb-1">Impact</p>
                            <p className="text-white/70 text-sm">{problem.impact}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-6 border-t border-white/10">
                <p className="text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Practical Solutions
                </p>
                <ul className="space-y-2">
                    {problem.solutions.map((solution, i) => (
                        <li key={i} className="text-white/70 text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 mt-1.5 flex-shrink-0" />
                            {solution}
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};
