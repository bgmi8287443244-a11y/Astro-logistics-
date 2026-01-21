
import React, { useState, useEffect } from 'react';
import { Page, ZodiacSign } from './types';
import { ZODIAC_SIGNS, FEATURED_ASTROLOGERS } from './constants';
import Layout from './components/Layout';
import AstroLive from './components/AstroLive';
import ImageAnalysis from './components/ImageAnalysis';
import KundliForm from './components/KundliForm';
import ChatInterface from './components/ChatInterface';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedZodiac, setSelectedZodiac] = useState<ZodiacSign | null>(null);
  const [horoscope, setHoroscope] = useState<string>('');
  const [loadingHoro, setLoadingHoro] = useState(false);

  const fetchHoroscope = async (sign: ZodiacSign) => {
    setSelectedZodiac(sign);
    setCurrentPage(Page.Horoscope);
    setLoadingHoro(true);
    try {
      const result = await geminiService.getQuickHoroscope(sign.name);
      setHoroscope(result || 'The stars are silent today. Try again soon.');
    } catch (e) {
      setHoroscope('Alignment error. The heavens are currently recalibrating.');
    } finally {
      setLoadingHoro(false);
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case Page.Home:
        return (
          <div className="space-y-16 pb-20">
            {/* Hero Section */}
            <section className="text-center py-12 px-4 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-indigo-500/10 blur-[120px] rounded-full -z-10"></div>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-yellow-100 mb-6 tracking-tight">
                    Your Path to <span className="text-yellow-500">Divine Wisdom</span>
                </h2>
                <p className="text-indigo-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                    Consult world-class astrologers and unlock the secrets of your destiny with AstroGemini's artificial spiritual intelligence.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <button onClick={() => setCurrentPage(Page.Consultation)} className="bg-yellow-500 hover:bg-yellow-400 text-indigo-950 px-8 py-4 rounded-full font-bold shadow-xl shadow-yellow-500/20 active:scale-95 transition-all">Talk to Astrologer</button>
                    <button onClick={() => setCurrentPage(Page.Chat)} className="bg-indigo-900/50 hover:bg-indigo-800 text-yellow-100 border border-yellow-500/30 px-8 py-4 rounded-full font-bold backdrop-blur-sm active:scale-95 transition-all">Start Chatting</button>
                </div>
            </section>

            {/* Zodiac Grid */}
            <section>
                <div className="flex justify-between items-end mb-8 border-b border-indigo-900/50 pb-4">
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-yellow-100">Daily Horoscopes</h3>
                        <p className="text-indigo-400 text-sm">Check your zodiac sign's forecast</p>
                    </div>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                    {ZODIAC_SIGNS.map((z) => (
                        <div 
                            key={z.name}
                            onClick={() => fetchHoroscope(z)}
                            className="bg-indigo-950/40 border border-indigo-900 hover:border-yellow-500/50 p-4 rounded-2xl flex flex-col items-center gap-2 cursor-pointer transition-all hover:-translate-y-1 group"
                        >
                            <span className="text-4xl group-hover:scale-110 transition-transform">{z.icon}</span>
                            <span className="font-bold text-indigo-100 text-sm">{z.name}</span>
                            <span className="text-[10px] text-indigo-400">{z.dateRange}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Astrologers */}
            <section>
                <div className="flex justify-between items-end mb-8 border-b border-indigo-900/50 pb-4">
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-yellow-100">Available Now</h3>
                        <p className="text-indigo-400 text-sm">Real-time guidance from expert spirits</p>
                    </div>
                    <button className="text-yellow-500 text-sm font-bold hover:underline">View All</button>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {FEATURED_ASTROLOGERS.map((a) => (
                        <div key={a.id} className="bg-indigo-950/30 rounded-3xl p-6 border border-indigo-900/50 flex gap-4 items-center hover:bg-indigo-900/30 transition-colors">
                            <div className="relative">
                                <img src={a.image} alt={a.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-800" />
                                {a.status === 'online' && <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-indigo-950"></div>}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-indigo-50 text-lg">{a.name}</h4>
                                <p className="text-indigo-400 text-sm mb-2">{a.specialty}</p>
                                <div className="flex items-center gap-1 text-xs text-yellow-400">
                                    <span>★</span>
                                    <span>{a.rating} ({a.experience}yr Exp)</span>
                                </div>
                            </div>
                            <div className="text-right flex flex-col items-end gap-2">
                                <div className="text-yellow-500 font-bold">₹{a.price}<span className="text-[10px] text-indigo-400">/min</span></div>
                                <div className="flex gap-2">
                                  <button onClick={() => setCurrentPage(Page.Consultation)} className="bg-yellow-500 hover:bg-yellow-400 text-indigo-950 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-lg active:scale-90">
                                      Buy/Sell
                                  </button>
                                  <button onClick={() => setCurrentPage(Page.Consultation)} className="bg-green-600 hover:bg-green-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-lg active:scale-90">
                                      Call
                                  </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
          </div>
        );
      case Page.Horoscope:
        return (
          <div className="max-w-2xl mx-auto">
            <button onClick={() => setCurrentPage(Page.Home)} className="text-indigo-400 mb-8 hover:text-yellow-500 transition-colors flex items-center gap-2">
                ← Back to Home
            </button>
            <div className="bg-indigo-950/40 p-10 rounded-3xl border border-yellow-500/20 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                {selectedZodiac && (
                    <>
                        <div className="text-7xl mb-6 inline-block bg-yellow-500/20 p-6 rounded-full">{selectedZodiac.icon}</div>
                        <h2 className="text-4xl font-serif font-bold text-yellow-100 mb-2">{selectedZodiac.name}</h2>
                        <p className="text-indigo-400 uppercase tracking-widest text-xs mb-8">{selectedZodiac.dateRange} • {selectedZodiac.element} Sign</p>
                        
                        {loadingHoro ? (
                            <div className="space-y-4 py-10">
                                <div className="h-4 bg-indigo-900 rounded-full animate-pulse w-3/4 mx-auto"></div>
                                <div className="h-4 bg-indigo-900 rounded-full animate-pulse w-full"></div>
                                <div className="h-4 bg-indigo-900 rounded-full animate-pulse w-5/6 mx-auto"></div>
                            </div>
                        ) : (
                            <p className="text-xl text-indigo-50 italic leading-relaxed font-light mb-10">
                                "{horoscope}"
                            </p>
                        )}
                        <div className="grid grid-cols-3 gap-4 border-t border-indigo-900 pt-8">
                            <div><p className="text-[10px] uppercase text-indigo-400 mb-1">Luck</p><p className="text-yellow-500 font-bold">85%</p></div>
                            <div><p className="text-[10px] uppercase text-indigo-400 mb-1">Color</p><p className="text-yellow-500 font-bold">Gold</p></div>
                            <div><p className="text-[10px] uppercase text-indigo-400 mb-1">Number</p><p className="text-yellow-500 font-bold">7</p></div>
                        </div>
                    </>
                )}
            </div>
          </div>
        );
      case Page.Consultation:
        return <AstroLive />;
      case Page.Chat:
        return <ChatInterface />;
      case Page.Palmistry:
        return <ImageAnalysis type="palm" />;
      case Page.Kundli:
        return <KundliForm />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <Layout currentPage={currentPage} setPage={setCurrentPage}>
      {renderContent()}
    </Layout>
  );
};

export default App;
