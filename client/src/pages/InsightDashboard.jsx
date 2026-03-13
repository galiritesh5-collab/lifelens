import React, { useState, useEffect } from 'react';
import { Activity, Brain, Battery, CheckCircle, AlertTriangle, Zap, Moon, Heart, Flame, Smile } from 'lucide-react';

const InsightDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/insights')
      .then(res => res.json())
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  const score = data?.wellnessScore || 0;
  
  // Helpers for UI
  const getScoreColor = (val) => {
    if (val >= 80) return 'text-green-600';
    if (val >= 60) return 'text-blue-500';
    if (val >= 40) return 'text-yellow-600';
    return 'text-red-500';
  };

  const ScoreCard = ({ title, value, max, icon }) => (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl font-bold ${getScoreColor(value * (100 / max))}`}>
            {value}
          </span>
          <span className="text-gray-400 text-sm">/ {max}</span>
        </div>
      </div>
      <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
        {icon}
      </div>
    </div>
  );

  const rd = data?.recentData || {};

  // Grouping insights by category
  const groupedInsights = data?.insights?.reduce((acc, curr) => {
    if(!acc[curr.category]) acc[curr.category] = [];
    acc[curr.category].push(curr);
    return acc;
  }, {}) || {};

  const iconMap = {
    Activity, Brain, Battery, CheckCircle, AlertTriangle, Zap, Moon, Heart, Flame, Smile
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Wellness Overview</h2>
          <p className="text-gray-500 mt-1">Based on your recent lifestyle signals</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Wellness Score</p>
          <div className={`text-5xl font-black ${getScoreColor(score)}`}>
            {score}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ScoreCard title="Sleep Quality" value={rd.sleepQuality || 0} max={10} icon={<Moon size={24} />} />
        <ScoreCard title="Energy Level" value={rd.energyLevel || 0} max={10} icon={<Battery size={24} />} />
        <ScoreCard title="Productivity" value={rd.productivity || 0} max={10} icon={<CheckCircle size={24} />} />
        <ScoreCard title="Stress Level" value={rd.stressLevel || 0} max={10} icon={<Brain size={24} />} />
      </div>

      <div className="mt-8 mb-4 border-b border-gray-200 pb-2">
        <h3 className="text-xl font-bold text-gray-800">AI Insights</h3>
        <p className="text-gray-500 text-sm mt-1">Behavioral correlations discovered by the Insight Engine</p>
      </div>
      
      {Object.keys(groupedInsights).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedInsights).map(([category, insights], catIdx) => (
            <div key={catIdx}>
              <h4 className="text-sm font-bold text-gray-400 mb-3 ml-1 uppercase tracking-wider">{category}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {insights.map((insight, idx) => {
                  const IconComp = iconMap[insight.icon] || Activity;
                  const isWarning = insight.icon === 'AlertTriangle' || insight.icon === 'Battery';
                  const iconBg = isWarning ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600';
                  
                  return (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex gap-4 hover:shadow-md transition-shadow">
                      <div className={`p-3 rounded-lg flex-shrink-0 h-min ${iconBg}`}>
                        <IconComp size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm mb-1">{insight.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{insight.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500">No data found. Please log your day or generate demo data.</p>
        </div>
      )}
    </div>
  );
};

export default InsightDashboard;
