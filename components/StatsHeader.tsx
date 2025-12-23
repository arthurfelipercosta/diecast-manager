
import React from 'react';
import { CollectionStats } from '../types';

interface StatsHeaderProps {
  stats: CollectionStats;
}

const StatsHeader: React.FC<StatsHeaderProps> = ({ stats }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-lg shadow-slate-200">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Minha Coleção</p>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black">{stats.totalCars}</span>
          <span className="text-xs font-medium text-slate-500">itens</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex -space-x-1">
             {stats.treasureHunts > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center ring-2 ring-slate-900">
                   <span className="text-[8px] font-bold">TH</span>
                </span>
             )}
          </div>
          <span className="text-[10px] text-slate-400 font-bold uppercase">{stats.treasureHunts} Treasure Hunts</span>
        </div>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Valor Estimado</p>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black text-emerald-600 tracking-tight">{formatCurrency(stats.totalValue).replace('R$', '')}</span>
          <span className="text-xs font-bold text-emerald-600">BRL</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 font-medium">Média: {formatCurrency(stats.averageValue)}/un</p>
      </div>
    </div>
  );
};

export default StatsHeader;
