
// This is a placeholder for the actual API calls.
// It simulates the backend interaction to allow for frontend development.

/**
 * Simulates starting a research job on the backend.
 * @param {string} query The user's research query.
 * @returns {Promise<{jobId: string}>} A promise that resolves with a fake job ID.
 */
export const startResearchJob = (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const fakeJobId = `job_${Date.now()}`;
      console.log(`Simulating research job start for query: "${query}". Assigned Job ID: ${fakeJobId}`);
      resolve({ jobId: fakeJobId });
    }, 1000);
  });
};

/**
 * Simulates fetching the status of a job.
 * @param {string} jobId The ID of the job.
 * @returns {Promise<{status: string, message: string}>} A promise that resolves with the job status.
 */
export const getJobStatus = (jobId) => {
  // In a real app, this would poll the backend.
  // Here we'll just simulate a few states.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 'In Progress', message: '✅ Decomposing query... ➡️ Searching for sources...' });
    }, 2000);
  });
};

/**
 * Simulates fetching the final results of a job.
 * @param {string} jobId The ID of the job.
 * @returns {Promise<object>} A promise that resolves with the final job results.
 */
export const getJobResults = (jobId) => {
  // This would return the actual data from the backend.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ 
        query: "Sample Query",
        charts: [], // Placeholder for Chart.js data
        sources: [], // Placeholder for source cards
      });
    }, 4000);
  });
};
