'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InputBox } from '@/components/InputBox';
import { Results } from '@/components/Results';
import { Sparkles, ShieldAlert } from 'lucide-react';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (topic: string) => {
    setIsLoading(true);
    setResults(null);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze topic');
      }

      const data = await response.json();
      setResults(data);
    } catch (err: any) {
      console.error('Search error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden px-4 py-20 pb-40">
      {/* Background Mesh */}
      <div className="bg-mesh" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Uncovering Invisible Truths</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Invisible <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Problems</span> Finder
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Deep insights into the hidden societal issues that define our world but are rarely discussed.
          </p>
        </motion.div>

        {/* Input Section */}
        <InputBox onSearch={handleSearch} isLoading={isLoading} />

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-8 p-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-4 text-rose-400"
            >
              <ShieldAlert className="w-6 h-6 flex-shrink-0" />
              <p>{error}</p>
            </motion.div>
          )}

          {results && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12"
            >
              <Results data={results} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Placeholder for no results */}
        {!results && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center mt-32 text-white/20 italic"
          >
            "What's hidden is often what matters most."
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <footer className="absolute bottom-8 left-0 w-full text-center text-white/30 text-sm">
        <p>© 2026 Invisible Problems Finder • Built with Deep Analytics</p>
      </footer>
    </main>
  );
}
