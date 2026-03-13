import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileSetup = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    age: '',
    gender: 'Prefer not to say',
    height: '',
    weight: '',
    activityLevel: 'Light',
    medicalConditions: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/profile')
      .then(res => res.json())
      .then(data => {
        if(Object.keys(data).length > 0) setProfile(data);
      })
      .catch(console.error);
  }, []);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      navigate('/');
    } catch(err) {
      console.error(err);
      alert('Failed to save profile');
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-8">
      <div className="bg-indigo-600 p-6 text-white text-center">
        <h2 className="text-2xl font-bold">Profile Setup</h2>
        <p className="opacity-90 mt-1">Calibrate the Insight Engine to your biology.</p>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
            <input type="number" name="age" value={profile.age} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <select name="gender" value={profile.gender} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2">
              <option>Male</option>
              <option>Female</option>
              <option>Non-binary</option>
              <option>Prefer not to say</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
            <input type="number" name="height" value={profile.height} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
            <input type="number" name="weight" value={profile.weight} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-1">Baseline Activity Level</label>
            <select name="activityLevel" value={profile.activityLevel} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2">
              <option>Sedentary</option>
              <option>Light</option>
              <option>Moderate</option>
              <option>Active</option>
              <option>Athlete</option>
            </select>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-1">Known Medical Conditions (Optional)</label>
           <textarea name="medicalConditions" value={profile.medicalConditions} onChange={handleChange} rows="3" className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. Asthma, Anxiety"></textarea>
        </div>

        <button type="submit" className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm transition-colors text-lg mt-4">
          Save Profile
        </button>
      </form>
    </div>
  );
};

export default ProfileSetup;
