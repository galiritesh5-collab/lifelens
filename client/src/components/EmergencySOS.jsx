import React, { useState, useEffect } from 'react';
import { AlertCircle, Phone, X, HeartPulse, MapPin } from 'lucide-react';

const EmergencySOS = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [healthData, setHealthData] = useState(null);

  useEffect(() => {
    if (isOpen) {
      fetch('http://localhost:5000/api/health/import')
        .then(res => res.json())
        .then(data => setHealthData(data))
        .catch(console.error);
    }
  }, [isOpen]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-md text-sm font-bold transition-colors"
      >
        <AlertCircle size={16} />
        <span>SOS</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-red-900/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-red-600 text-white p-6 flex justify-between items-start">
              <div className="flex items-center gap-3">
                <AlertCircle size={32} className="animate-pulse" />
                <div>
                  <h2 className="text-xl font-bold">Emergency SOS Mode</h2>
                  <p className="text-red-100 text-sm">Alerting emergency contacts...</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-red-200 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                <h3 className="text-red-800 font-semibold mb-3">Live Medical Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs text-red-500 uppercase font-bold tracking-wider">Heart Rate</span>
                    <div className="flex items-end gap-1 text-red-700">
                      <HeartPulse size={20} className="mb-1" />
                      <span className="text-xl font-bold">{healthData?.heartRate?.resting || '--'}</span>
                      <span className="text-sm pb-0.5">bpm</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-xs text-red-500 uppercase font-bold tracking-wider">Location</span>
                    <div className="flex items-center gap-1 text-gray-700 mt-1">
                      <MapPin size={16} className="text-red-500" />
                      <span className="text-sm font-medium">Lat: 37.77, Lng: -122.41</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h3 className="text-gray-700 font-semibold mb-2">Emergency Contacts</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-white rounded-lg border border-gray-200">
                    <div>
                      <p className="font-medium text-gray-800">Mom</p>
                      <p className="text-xs text-gray-500">+1 (555) 123-4567</p>
                    </div>
                    <button className="p-2 bg-green-100 text-green-700 rounded-full">
                      <Phone size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-md transition-all active:scale-95">
                Cancel SOS Call
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EmergencySOS;
