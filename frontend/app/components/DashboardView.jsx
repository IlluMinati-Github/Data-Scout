// /frontend/app/components/DashboardView.jsx
'use client';

import DataChart from "./charts/DataChart";
import SourceCard from "./SourceCard";

const DashboardView = ({ results }) => {
  if (!results) {
    return null;
  }

  return (
    <div className="w-full">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">{results.query}</h1>
      
      <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
        {results.summary}
      </p>

      {/* Grid for Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {results.charts.length > 0 ? (
          results.charts.map((chart, index) => (
            <DataChart key={index} chartData={chart} />
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 text-center text-gray-500">
            No charts were generated for this query.
          </div>
        )}
      </div>

      <h2 className="text-3xl font-bold text-white mb-6">Sources</h2>
      {/* Grid for Sources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {results.sources.length > 0 ? (
          results.sources.map((source, index) => (
            <SourceCard key={index} source={source} />
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 xl:col-span-4 text-center text-gray-500">
            No sources were found for this query.
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardView;