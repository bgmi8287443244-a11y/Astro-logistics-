
import React from 'react';
import { Page } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setPage }) => {
  return (
    <div className="min-h-screen cosmic-gradient flex flex-col">
      <header className="sticky top-0 z-50 bg-[#0c0a1f]/80 backdrop-blur-md border-b border-indigo-900/50 px-4 py-3 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setPage(Page.Home)}
        >
          <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(234,179,8,0.4)]">
            ✨
          </div>
          <h1 className="text-xl font-serif font-bold text-yellow-100 tracking-wider">
            ASTRO<span className="text-yellow-500">GEMINI</span>
          </h1>
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium uppercase tracking-widest text-indigo-200">
          <button onClick={() => setPage(Page.Horoscope)} className={`hover:text-yellow-400 transition-colors ${currentPage === Page.Horoscope ? 'text-yellow-400' : ''}`}>Horoscopes</button>
          <button onClick={() => setPage(Page.Consultation)} className={`hover:text-yellow-400 transition-colors ${currentPage === Page.Consultation ? 'text-yellow-400' : ''}`}>Live Talk</button>
          <button onClick={() => setPage(Page.Chat)} className={`hover:text-yellow-400 transition-colors ${currentPage === Page.Chat ? 'text-yellow-400' : ''}`}>Chat</button>
          <button onClick={() => setPage(Page.Kundli)} className={`hover:text-yellow-400 transition-colors ${currentPage === Page.Kundli ? 'text-yellow-400' : ''}`}>Kundli</button>
          <button onClick={() => setPage(Page.Palmistry)} className={`hover:text-yellow-400 transition-colors ${currentPage === Page.Palmistry ? 'text-yellow-400' : ''}`}>Palmistry</button>
        </nav>
        <div className="flex items-center gap-3">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-indigo-950 px-4 py-1.5 rounded-full text-sm font-bold transition-all shadow-lg active:scale-95">
                Login
            </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="bg-indigo-950/30 border-t border-indigo-900/50 py-8 px-4 text-center">
        <p className="text-indigo-300 text-sm mb-4">© 2024 AstroGemini. All rights reserved. Spiritual insights for a modern world.</p>
        <div className="flex justify-center gap-6 text-indigo-400 text-xs uppercase tracking-widest">
          <a href="#" className="hover:text-yellow-500">Privacy</a>
          <a href="#" className="hover:text-yellow-500">Terms</a>
          <a href="#" className="hover:text-yellow-500">Disclaimer</a>
        </div>
      </footer>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0c0a1f] border-t border-indigo-900/50 flex justify-around py-3 px-2 z-50">
        <NavButton icon="🏠" label="Home" active={currentPage === Page.Home} onClick={() => setPage(Page.Home)} />
        <NavButton icon="💬" label="Chat" active={currentPage === Page.Chat} onClick={() => setPage(Page.Chat)} />
        <NavButton icon="🎙️" label="Live" active={currentPage === Page.Consultation} onClick={() => setPage(Page.Consultation)} />
        <NavButton icon="🖐️" label="Hand" active={currentPage === Page.Palmistry} onClick={() => setPage(Page.Palmistry)} />
        <NavButton icon="📜" label="Kundli" active={currentPage === Page.Kundli} onClick={() => setPage(Page.Kundli)} />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ icon: string; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 flex-1 ${active ? 'text-yellow-500' : 'text-indigo-400'}`}>
    <span className="text-xl">{icon}</span>
    <span className="text-[10px] uppercase font-bold tracking-tighter">{label}</span>
  </button>
);

export default Layout;
