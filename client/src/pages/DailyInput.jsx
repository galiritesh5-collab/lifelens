import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DailyInput = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    caloriesConsumed: '',
    exerciseMinutes: '',
    caloriesBurned: '',
    heartRate: '',
    breathingRate: '',
    steps: '',
    waterIntake: '',
    screenTime: '',
    studyHours: '',
    workloadLevel: 5,
    foodDescription: '',
    journalEntry: ''
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    // For text inputs don't cast to Number
    if (type === 'text' || type === 'textarea') {
       setFormData(prev => ({ ...prev, [name]: value }));
    } else {
       setFormData(prev => ({ ...prev, [name]: value === '' || isNaN(value) ? value : Number(value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/daily-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      navigate('/');
    } catch (error) {
      console.error(error);
      alert('Failed to log data');
    }
  };

  const SliderField = ({ label, name, min, max }) => (
    <div className="space-y-2">
      <div className="flex justify-between">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="text-sm font-bold text-blue-600">{formData[name]}</span>
      </div>
      <input type="range" name={name} min={min} max={max} value={formData[name]} onChange={handleChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
      <div className="flex justify-between text-xs text-gray-400">
        <span>Low ({min})</span><span>High ({max})</span>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-blue-600 p-6 text-white text-center">
        <h2 className="text-2xl font-bold">Log Your Day</h2>
        <p className="opacity-90 mt-1">Consistency helps the AI understand your baseline.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-8">
        
        {/* Physiological Signals */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Physiological Signals</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Heart Rate (bpm)</label>
              <input type="number" name="heartRate" value={formData.heartRate} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 65" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Breathing Rate (brpm)</label>
              <input type="number" name="breathingRate" value={formData.breathingRate} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 14" />
            </div>
          </div>
        </div>

        {/* Activity & Nutrition */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Activity & Nutrition</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Steps</label>
              <input type="number" name="steps" value={formData.steps} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 8500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Exercise (Mins)</label>
              <input type="number" name="exerciseMinutes" value={formData.exerciseMinutes} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 45" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Calories Consumed</label>
              <input type="number" name="caloriesConsumed" value={formData.caloriesConsumed} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 2200" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Calories Burned</label>
              <input type="number" name="caloriesBurned" value={formData.caloriesBurned} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 2500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Water Intake (Liters)</label>
              <input type="number" step="0.1" name="waterIntake" value={formData.waterIntake} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 2.5" />
            </div>
          </div>
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Food Description</label>
              <input type="text" name="foodDescription" value={formData.foodDescription} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. Oatmeal, Salad, Pasta" />
          </div>
        </div>

        {/* Mental & Work */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Behavior & Work</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Screen Time (Hours)</label>
              <input type="number" step="0.5" name="screenTime" value={formData.screenTime} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 6.5" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Study/Work Time (Hours)</label>
              <input type="number" step="0.5" name="studyHours" value={formData.studyHours} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. 4" />
            </div>
          </div>
          
          <SliderField label="Workload Level" name="workloadLevel" min="1" max="10" />
          
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Daily Journal Entry</label>
             <textarea name="journalEntry" value={formData.journalEntry} onChange={handleChange} rows="3" className="w-full border border-gray-300 rounded-md p-2" placeholder="How did you feel today? Any specific events?"></textarea>
          </div>
        </div>

        <button type="submit" className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm transition-colors text-lg">
          Save Daily Patterns
        </button>
      </form>
    </div>
  );
};

export default DailyInput;
