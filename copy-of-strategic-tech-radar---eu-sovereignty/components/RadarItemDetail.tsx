
import React from 'react';
import { RadarItem } from '../types';
import { QUADRANT_COLORS } from '../constants';

interface RadarItemDetailProps {
  item: RadarItem;
  onClose: () => void;
}

const RadarItemDetail: React.FC<RadarItemDetailProps> = ({ item, onClose }) => {
  const getSovereigntyColor = (note: string) => {
    switch (note) {
      case 'EU-friendly': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'EU-neutral': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'US-centric': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'High Lock-in Risk': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="p-1" style={{ backgroundColor: QUADRANT_COLORS[item.quadrant] }}></div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600`}>
                {item.ring}
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getSovereigntyColor(item.sovereignty_note)}`}>
                {item.sovereignty_note}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{item.name}</h2>
            <p className="text-sm text-slate-500">{item.quadrant}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition text-slate-400 hover:text-slate-600">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="prose prose-slate prose-sm mb-6">
          <p className="text-slate-600 leading-relaxed">{item.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Business Impact</h4>
            <p className="text-sm font-semibold text-slate-800">{item.business_impact}</p>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Time to Value</h4>
            <p className="text-sm font-semibold text-slate-800">{item.time_to_value_months} Months</p>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-2">Industry Relevance</h4>
          <div className="flex flex-wrap gap-2">
            {item.industry_relevance.map(ind => (
              <span key={ind} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700">
                {ind}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
          <span>Last Updated: {item.last_updated}</span>
          <button className="text-blue-600 font-semibold hover:underline">
            View Internal Case Study <i className="fa-solid fa-arrow-up-right-from-square ml-1"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RadarItemDetail;
