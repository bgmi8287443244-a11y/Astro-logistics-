
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const KundliForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    time: '',
    place: '',
    gender: 'Male'
  });
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const details = `Name: ${formData.name}, DOB: ${formData.dob}, Time: ${formData.time}, Place: ${formData.place}, Gender: ${formData.gender}`;
      const result = await geminiService.analyzeKundli(details);
      setReport(result || 'Unable to generate Kundli.');
    } catch (err) {
      setReport('Celestial alignment failed. Please check your data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {!report ? (
        <div className="bg-indigo-950/30 p-10 rounded-3xl border border-indigo-800/50 max-w-xl mx-auto shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-yellow-100 mb-2">Generate Kundli</h2>
            <p className="text-indigo-300">Enter birth details for a deep planetary analysis</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-indigo-300 text-sm font-bold mb-2">Full Name</label>
              <input 
                type="text" required
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-indigo-900/50 border border-indigo-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500 outline-none" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-indigo-300 text-sm font-bold mb-2">Date of Birth</label>
                <input 
                  type="date" required
                  value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})}
                  className="w-full bg-indigo-900/50 border border-indigo-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-indigo-300 text-sm font-bold mb-2">Time of Birth</label>
                <input 
                  type="time" required
                  value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})}
                  className="w-full bg-indigo-900/50 border border-indigo-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500 outline-none" 
                />
              </div>
            </div>
            <div>
              <label className="block text-indigo-300 text-sm font-bold mb-2">Place of Birth</label>
              <input 
                type="text" required placeholder="City, State, Country"
                value={formData.place} onChange={e => setFormData({...formData, place: e.target.value})}
                className="w-full bg-indigo-900/50 border border-indigo-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-yellow-500 outline-none" 
              />
            </div>
            <button 
              type="submit" disabled={loading}
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-indigo-950 font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? 'Synthesizing Planetary Data...' : 'Generate Cosmic Blueprint'}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-yellow-500/20 shadow-2xl relative">
          <button 
            onClick={() => setReport('')}
            className="absolute top-6 right-6 text-indigo-400 hover:text-yellow-500 transition-colors"
          >
            ← Generate New
          </button>
          <div className="text-center mb-10">
            <h2 className="text-4xl font-serif font-bold text-yellow-100 mb-2">Your Cosmic Report</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          </div>
          <div className="prose prose-invert prose-yellow max-w-none text-indigo-50 leading-relaxed whitespace-pre-wrap">
            {report}
          </div>
          <div className="mt-12 flex justify-center">
            <button className="bg-indigo-900/50 text-yellow-500 border border-yellow-500/30 px-8 py-3 rounded-full font-bold hover:bg-indigo-800 transition-all">
                Download PDF Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default KundliForm;
