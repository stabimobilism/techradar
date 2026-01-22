
import React from 'react';
import { RadarItem, Ring } from '../types';

interface NewsletterViewProps {
  items: RadarItem[];
}

const NewsletterView: React.FC<NewsletterViewProps> = ({ items }) => {
  const latestChanges = items.filter(item => item.is_new).slice(0, 3);
  const movement = items.filter(i => i.ring === Ring.ADOPT).slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden mb-8">
        <div className="bg-slate-900 p-8 text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-blue-400 text-sm font-bold uppercase tracking-widest mb-1">Internal Strategic Briefing</p>
              <h1 className="text-3xl font-bold">Tech Radar Monthly</h1>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-sm">Issue #14</p>
              <p className="text-slate-400 text-sm">June 2024</p>
            </div>
          </div>
          <p className="text-slate-300 max-w-2xl text-lg">
            This month focusing on the shift towards sovereign AI foundation models and the rising regulatory pressure of the EU Digital Product Passport.
          </p>
        </div>

        <div className="p-8 space-y-12">
          {/* Section 1: Crucial Changes */}
          <section>
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-2">
              <span className="w-1 h-6 bg-blue-600"></span>
              <h2 className="text-xl font-bold text-slate-900">What has changed</h2>
            </div>
            <div className="space-y-6">
              {latestChanges.length > 0 ? latestChanges.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    NEW
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{item.name} enters {item.ring}</h3>
                    <p className="text-slate-600 text-sm mb-2">{item.description}</p>
                    <div className="flex gap-3 items-center text-xs">
                      <span className="text-slate-400 uppercase font-bold tracking-tighter">Strategic Trigger:</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700">Market Maturity</span>
                    </div>
                  </div>
                </div>
              )) : (
                <p className="text-slate-500 italic">No significant shifts this period.</p>
              )}
            </div>
          </section>

          {/* Section 2: Strategic Movements */}
          <section>
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-2">
              <span className="w-1 h-6 bg-emerald-600"></span>
              <h2 className="text-xl font-bold text-slate-900">Movements to ADOPT</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {movement.map(item => (
                <div key={item.id} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-1">{item.name}</h3>
                  <p className="text-xs text-slate-500 mb-3">{item.quadrant}</p>
                  <p className="text-sm text-slate-600">Scaling across all machinery business units. Ready for enterprise-wide implementation.</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Strategic Reading */}
          <section className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-book-open"></i> Executive Reading List
            </h2>
            <ul className="space-y-4">
              <li className="flex justify-between items-center group">
                <div>
                  <h4 className="font-bold text-blue-800 text-sm group-hover:underline cursor-pointer">The Impact of EU AI Act on Industrial Automation</h4>
                  <p className="text-xs text-blue-600">Source: VDMA Whitepaper</p>
                </div>
                <i className="fa-solid fa-chevron-right text-blue-400"></i>
              </li>
              <li className="flex justify-between items-center group">
                <div>
                  <h4 className="font-bold text-blue-800 text-sm group-hover:underline cursor-pointer">Sovereign Data Spaces in Manufacturing 2024</h4>
                  <p className="text-xs text-blue-600">Source: Gaia-X Association</p>
                </div>
                <i className="fa-solid fa-chevron-right text-blue-400"></i>
              </li>
            </ul>
          </section>

          <div className="pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-xs">Max 5-minute read. Strategic instrument, not a tech blog.</p>
            <button className="mt-4 px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition">
              Share Feedback with Strategy Unit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterView;
