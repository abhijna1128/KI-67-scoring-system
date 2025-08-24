import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Performance = () => {
  // Sample data for the charts
  const iccData = [
    { name: 'Observer 1', ICC: 0.85 },
    { name: 'Observer 2', ICC: 0.92 },
    { name: 'Observer 3', ICC: 0.78 },
    { name: 'Observer 4', ICC: 0.89 },
    { name: 'Observer 5', ICC: 0.81 },
  ];

  const accuracyData = [
    { name: 'Observer 1', accuracy: 92 },
    { name: 'Observer 2', accuracy: 95 },
    { name: 'Observer 3', accuracy: 88 },
    { name: 'Observer 4', accuracy: 94 },
    { name: 'Observer 5', accuracy: 90 },
  ];

  const agreementData = [
    { name: 'Observer 1', agreement: 0.91 },
    { name: 'Observer 2', agreement: 0.96 },
    { name: 'Observer 3', agreement: 0.85 },
    { name: 'Observer 4', agreement: 0.93 },
    { name: 'Observer 5', agreement: 0.89 },
  ];

  return (
    <div className="py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Performance Metrics Dashboard</h1>
        <p className="text-muted-foreground">Monitor ICC, accuracy, and inter-observer agreement metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* ICC Chart */}
        <div className="bg-card rounded-lg border p-4">
          <h2 className="text-xl font-semibold mb-4">ICC (Intraclass Correlation Coefficient)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={iccData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 1]} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="ICC" 
                stroke="#8884d8" 
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Accuracy Chart */}
        <div className="bg-card rounded-lg border p-4">
          <h2 className="text-xl font-semibold mb-4">Accuracy (%)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[80, 100]} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="accuracy" 
                stroke="#82ca9d" 
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Inter-Observer Agreement Chart */}
        <div className="bg-card rounded-lg border p-4">
          <h2 className="text-xl font-semibold mb-4">Inter-Observer Agreement</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={agreementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0.8, 1]} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="agreement" 
                stroke="#ffc658" 
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="bg-card rounded-lg border p-6">
        <h2 className="text-xl font-semibold mb-4">Summary Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">0.85</div>
            <div className="text-sm text-muted-foreground">Average ICC</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">91.8%</div>
            <div className="text-sm text-muted-foreground">Average Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">0.91</div>
            <div className="text-sm text-muted-foreground">Average Agreement</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
