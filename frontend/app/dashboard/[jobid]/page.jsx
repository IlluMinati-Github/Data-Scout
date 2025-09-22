// /frontend/app/dashboard/[jobId]/page.jsx
'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getJobStatus, getJobResults } from '@/app/lib/api';
import DashboardView from '@/app/components/DashboardView';

const DashboardPage = () => {
  const { jobId } = useParams();
  const [status, setStatus] = useState('PENDING');
  const [progressLog, setProgressLog] = useState([]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!jobId) return;

    // Polling function to check job status
    const pollStatus = async () => {
      try {
        const statusResponse = await getJobStatus(jobId);
        setStatus(statusResponse.status);
        setProgressLog(statusResponse.progressLog);

        if (statusResponse.status === 'SUCCESS') {
          const resultsResponse = await getJobResults(jobId);
          setResults(resultsResponse);
        } else if (statusResponse.status === 'FAILED') {
          setError('The research job failed. Please try a different query.');
        } else {
          // Continue polling if the job is not yet complete
          setTimeout(pollStatus, 3000); // Poll every 3 seconds
        }
      } catch (err) {
        setError('Failed to fetch job status or results.');
        console.error(err);
      }
    };

    pollStatus();
  }, [jobId]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h2 className="text-3xl font-bold text-red-500 mb-4">Error</h2>
        <p className="text-gray-400">{error}</p>
      </div>
    );
  }

  if (status !== 'SUCCESS' || !results) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Research in Progress...</h2>
        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-8"></div>
        <div className="text-left bg-slate-800/70 p-6 rounded-lg shadow-lg max-w-lg w-full">
          {progressLog.map((log, index) => (
            <p key={index} className="text-gray-300 font-mono mb-2">
              <span className="text-green-400 mr-2">✅</span> {log}
            </p>
          ))}
        </div>
      </div>
    );
  }

  // If the status is SUCCESS and we have results, render the dashboard view
  return <DashboardView results={results} />;
};

export default DashboardPage;