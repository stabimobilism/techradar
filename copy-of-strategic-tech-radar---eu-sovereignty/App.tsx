
import React, { useState, useMemo } from 'react';
import { Quadrant, Ring, RadarItem } from './types';
import { INITIAL_RADAR_ITEMS } from './constants';
import Sidebar from './components/Sidebar';
import RadarChart from './components/RadarChart';
import RadarItemDetail from './components/RadarItemDetail';
import NewsletterView from './components/NewsletterView';

const App: React.FC = () => {
  const [activeQuadrant, setActiveQuadrant] = useState<Quadrant | 'All'>('All');
  const [activeRing, setActiveRing] = useState<Ring | 'All'>('All');
  const [selectedItem, setSelectedItem] = useState<RadarItem | null>(null);
  const [view, setView] = useState<'Radar' | 'Newsletter' | 'Settings'>('Radar');
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const filteredItems = useMemo(() => {
    return INITIAL_RADAR_ITEMS.filter(item => {
      const qMatch = activeQuadrant === 'All' || item.quadrant === activeQuadrant;
      const rMatch = activeRing === 'All' || item.ring === activeRing;
      return qMatch && rMatch;
    });
  }, [activeQuadrant, activeRing]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.endsWith('@firmendomain.com')) {
      setIsSubscribed(true);
      alert('Subscription confirmed for restricted domain.');
    } else {
      alert('Subscription Rejected: Only @firmendomain.com emails are permitted.');
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        activeQuadrant={activeQuadrant}
        setActiveQuadrant={setActiveQuadrant}
        activeRing={activeRing}
        setActiveRing={setActiveRing}
        view={view}
        setView={setView}
      />

      <main className="flex-1 overflow-y-auto relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="font-bold text-slate-800">{view}</h2>
            {view === 'Radar' && (
              <div className="flex gap-2">
                {activeQuadrant !== 'All' && (
                  <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-xs flex items-center gap-1">
                    {activeQuadrant}
                    <button onClick={() => setActiveQuadrant('All')}><i className="fa-solid fa-xmark"></i></button>
                  </span>
                )}
                {activeRing !== 'All' && (
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs flex items-center gap-1">
                    {activeRing}
                    <button onClick={() => setActiveRing('All')}><i className="fa-solid fa-xmark"></i></button>
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Last Update: May 2024
            </div>
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="name@firmendomain.com"
                  className="px-3 py-1.5 text-xs border border-slate-200 rounded-md focus:ring-1 focus:ring-blue-500 outline-none w-48"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="bg-slate-900 text-white text-xs px-3 py-1.5 rounded-md hover:bg-slate-800 transition">
                  Subscribe
                </button>
              </form>
            ) : (
              <div className="text-xs text-blue-600 font-bold flex items-center gap-1">
                <i className="fa-solid fa-circle-check"></i> Subscribed
              </div>
            )}
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 h-[calc(100vh-64px)] overflow-y-auto">
          {view === 'Radar' ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              <div className="xl:col-span-8">
                <RadarChart
                  items={filteredItems}
                  onSelectItem={setSelectedItem}
                  selectedItemId={selectedItem?.id}
                />
                
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                   <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Adopt</p>
                      <p className="text-sm text-slate-600">Actively deploy & scale</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Trial</p>
                      <p className="text-sm text-slate-600">Pilot with high focus</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Assess</p>
                      <p className="text-sm text-slate-600">Strategy & research</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Hold</p>
                      <p className="text-sm text-slate-600">No priority / High risk</p>
                   </div>
                </div>
              </div>
              
              <div className="xl:col-span-4 sticky top-0">
                {selectedItem ? (
                  <RadarItemDetail
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                  />
                ) : (
                  <div className="bg-white rounded-xl border-2 border-dashed border-slate-200 p-12 text-center">
                    <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fa-solid fa-hand-pointer text-2xl"></i>
                    </div>
                    <h3 className="text-slate-900 font-bold mb-1">Selection Needed</h3>
                    <p className="text-slate-500 text-sm">Select an item on the radar to view strategic details and impact analysis.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <NewsletterView items={INITIAL_RADAR_ITEMS} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
