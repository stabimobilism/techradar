
import React from 'react';
import { Quadrant, Ring } from '../types';
import { QUADRANT_COLORS } from '../constants';

interface SidebarProps {
  activeQuadrant: Quadrant | 'All';
  setActiveQuadrant: (q: Quadrant | 'All') => void;
  activeRing: Ring | 'All';
  setActiveRing: (r: Ring | 'All') => void;
  view: 'Radar' | 'Newsletter' | 'Settings';
  setView: (v: 'Radar' | 'Newsletter' | 'Settings') => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeQuadrant,
  setActiveQuadrant,
  activeRing,
  setActiveRing,
  view,
  setView
}) => {
  return (
    <aside className="w-80 bg-slate-900 text-white min-h-screen p-6 flex flex-col gap-8 shrink-0">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
          <i className="fa-solid fa-crosshairs text-xl"></i>
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">Strategic Tech Radar</h1>
          <p className="text-xs text-slate-400">EU Sovereignty Focus</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        <button
          onClick={() => setView('Radar')}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${view === 'Radar' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
        >
          <i className="fa-solid fa-chart-pie"></i>
          <span className="font-medium">Radar View</span>
        </button>
        <button
          onClick={() => setView('Newsletter')}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${view === 'Newsletter' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
        >
          <i className="fa-solid fa-envelope-open-text"></i>
          <span className="font-medium">Monthly Newsletter</span>
        </button>
      </nav>

      {view === 'Radar' && (
        <div className="flex flex-col gap-6">
          <div className="pt-6 border-t border-slate-800">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quadrants</h3>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => setActiveQuadrant('All')}
                className={`text-left px-3 py-2 rounded-md text-sm transition ${activeQuadrant === 'All' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                All Quadrants
              </button>
              {Object.values(Quadrant).map((q) => (
                <button
                  key={q}
                  onClick={() => setActiveQuadrant(q)}
                  className={`text-left px-3 py-2 rounded-md text-sm flex items-center gap-2 transition ${activeQuadrant === q ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: QUADRANT_COLORS[q] }}></span>
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Rings</h3>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => setActiveRing('All')}
                className={`text-left px-3 py-2 rounded-md text-sm transition ${activeRing === 'All' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                All Rings
              </button>
              {Object.values(Ring).map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRing(r)}
                  className={`text-left px-3 py-2 rounded-md text-sm transition ${activeRing === r ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-auto pt-6 border-t border-slate-800 text-xs text-slate-500">
        <p>© 2024 Strategic Radar Unit</p>
        <p className="mt-1">Firm-Only Access</p>
      </div>
    </aside>
  );
};

export default Sidebar;
