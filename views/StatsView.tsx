
import React from 'react';
import { CollectionStats, Car } from '../types';

interface StatsViewProps {
  stats: CollectionStats;
  cars: Car[];
}

const StatsView: React.FC<StatsViewProps> = ({ stats, cars }) => {
  const topManufacturers = Array.from(
    cars.reduce((acc, c) => acc.set(c.fabricante, (acc.get(c.fabricante) || 0) + 1), new Map())
  ).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div className="max-w-xl mx-auto px-4 pt-6 space-y-8 animate-in fade-in duration-300">
      <header>
        <h2 className="text-2xl font-black text-slate-900 uppercase italic">Analytics Dashboard</h2>
        <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">Relatórios de Valor e Raridade</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Patrimônio Líquido</p>
           <h3 className="text-4xl font-black italic">R$ {stats.totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
           <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
              <div>
                <p className="text-[9px] font-black text-slate-500 uppercase">Total de Peças</p>
                <p className="text-xl font-black">{stats.totalCars}</p>
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-500 uppercase">Média por Item</p>
                <p className="text-xl font-black">R$ {stats.averageValue.toFixed(2)}</p>
              </div>
           </div>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm">
           <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">Ranking de Fabricantes</h4>
           <div className="space-y-4">
              {topManufacturers.map(([name, count]) => (
                <div key={name} className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-slate-50 rounded flex items-center justify-center font-bold text-[10px] text-slate-400">{count}</div>
                   <div className="flex-1 h-2 bg-slate-50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-slate-900 rounded-full" 
                        style={{ width: `${(count / stats.totalCars) * 100}%` }}
                      />
                   </div>
                   <span className="text-xs font-black text-slate-800 uppercase">{name}</span>
                </div>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="bg-amber-50 border border-amber-100 p-4 rounded-3xl">
              <p className="text-[9px] font-black text-amber-600 uppercase">TH Super (T-Hunt$)</p>
              <p className="text-3xl font-black text-amber-700">{stats.thSuper}</p>
           </div>
           <div className="bg-slate-100 border border-slate-200 p-4 rounded-3xl">
              <p className="text-[9px] font-black text-slate-600 uppercase">TH Regular</p>
              <p className="text-3xl font-black text-slate-700">{stats.thRegular}</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StatsView;
