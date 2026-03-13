import React, { useState } from 'react';
import { Database, Loader } from 'lucide-react';

const DemoGenerator = () => {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await fetch('http://localhost:5000/api/demo-data', { method: 'POST' });
      // Minor delay for realism
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } catch (error) {
      console.error('Failed to generate demo data', error);
      alert('Ensure backend server is running on port 5000.');
    } finally {
      if(!window.location.reload) setLoading(false);
    }
  };

  return (
    <button
      onClick={handleGenerate}
      disabled={loading}
      className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors"
      title="Generate demo data to populate dashboard"
    >
      {loading ? <Loader size={16} className="animate-spin" /> : <Database size={16} />}
      <span className="hidden sm:inline">Demo Data</span>
    </button>
  );
};

export default DemoGenerator;
