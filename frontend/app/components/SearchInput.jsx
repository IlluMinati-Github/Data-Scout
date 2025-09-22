'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Typed from 'typed.js';
import { startResearchJob } from '@/app/lib/api';

const SearchInput = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const typedEl = useRef(null);

  useEffect(() => {
    const options = {
      strings: [
        'Compare solar energy adoption rates in G7 nations...',
        'Find market share data for EV companies in Europe...',
        'What are the latest trends in quantum computing research?...',
        'Analyze the economic impact of AI on the US job market...',
      ],
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 2000,
      loop: true,
      smartBackspace: true,
    };

    const typed = new Typed(typedEl.current, options);

    return () => {
      typed.destroy();
    };
  }, []);

  const handleInputChange = (e) => {
    // If user starts typing, hide the typed animation if it's visible
    if (typedEl.current) {
        typedEl.current.parentElement.style.display = e.target.value ? 'none' : 'inline';
    }
    setQuery(e.target.value);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const { jobId } = await startResearchJob(query);
      router.push(`/dashboard/${jobId}`);
    } catch (error) {
      console.error('Failed to start research job:', error);
      // Here you might want to show an error message to the user
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="relative flex items-center bg-slate-800/70 border border-slate-700 rounded-full shadow-lg backdrop-blur-sm focus-within:border-cyan-400 transition-colors duration-300">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          className="w-full bg-transparent text-lg text-white placeholder-gray-400 px-6 py-4 rounded-full focus:outline-none"
          placeholder={query ? '' : ''} // The placeholder is handled by Typed.js
          disabled={isLoading}
        />
        <span ref={typedEl} className="absolute left-6 text-gray-400 text-lg pointer-events-none"></span>
        <button 
          type="submit" 
          disabled={isLoading}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-cyan-500 text-white font-bold rounded-full px-6 py-3 hover:bg-cyan-600 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            'Scout'
          )}
        </button>
      </div>
    </form>
  );
};

export default SearchInput;
