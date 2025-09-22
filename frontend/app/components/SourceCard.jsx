// /frontend/app/components/SourceCard.jsx
'use client';

import Link from 'next/link';

const SourceCard = ({ source }) => {
  // Determine the color of the score pill based on the score value
  const getScoreColor = (score) => {
    if (score >= 85) {
      return 'bg-green-600'; // High Authority
    }
    if (score >= 60) {
      return 'bg-yellow-500'; // Medium Authority
    }
    return 'bg-red-600'; // Low Authority / Verify Manually
  };

  return (
    <div className="relative bg-slate-800/70 border border-slate-700 rounded-lg p-6 shadow-lg backdrop-blur-sm transition-transform hover:scale-[1.02] duration-300">
      <div className="flex flex-col h-full">
        <Link 
          href={source.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-lg font-semibold text-cyan-400 hover:underline transition-colors mb-2"
        >
          {source.title}
        </Link>
        <p className="text-gray-400 text-sm mb-4 truncate">{source.domain}</p>
        
        <div className="mt-auto">
          <span 
            className={`inline-block px-4 py-1 text-xs font-bold text-white rounded-full ${getScoreColor(source.score)}`}
          >
            Score: {source.score}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SourceCard;