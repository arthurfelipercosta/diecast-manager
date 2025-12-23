
import React, { useState, useEffect, useMemo } from 'react';
import { Car, SortOption, CollectionStats, THType } from './types';
import CarCard from './components/CarCard';
import StatsHeader from './components/StatsHeader';
import AddView from './views/AddView';
import StatsView from './views/StatsView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'add' | 'stats'>('home');
  const [cars, setCars] = useState<Car[]>([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('collector_v3');
    if (saved) setCars(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('collector_v3', JSON.stringify(cars));
  }, [cars]);

  const stats = useMemo<CollectionStats>(() => {
    const totalValue = cars.reduce((acc, car) => acc + (car.precoVenda || 0), 0);
    const thRegular = cars.filter(c => c.thType === 'regular').length;
    const thSuper = cars.filter(c => c.thType === 'super').length;
    return {
      totalCars: cars.length,
      totalValue,
      averageValue: cars.length ? totalValue / cars.length : 0,
      thRegular,
      thSuper,
      // Calculate total treasure hunts combining both property sources
      treasureHunts: cars.filter(c => c.thType !== 'none' || c.treasureHunt).length
    };
  }, [cars]);

  const handleSaveCar = (carData: Partial<Car>) => {
    if (carData.id) {
      setCars(prev => prev.map(c => c.id === carData.id ? { ...c, ...carData } as Car : c));
    } else {
      const newCar: Car = {
        ...carData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: Date.now()
      } as Car;
      setCars(prev => [newCar, ...prev]);
    }
    setActiveTab('home');
    setEditingCar(null);
  };

  const filteredCars = useMemo(() => {
    return cars
      .filter(c => 
        c.nome.toLowerCase().includes(search.toLowerCase()) || 
        c.fabricante.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === 'value-high') return b.precoVenda - a.precoVenda;
        if (sortBy === 'value-low') return a.precoVenda - b.precoVenda;
        return b.createdAt - a.createdAt;
      });
  }, [cars, search, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Views */}
      {activeTab === 'home' && (
        <div className="max-w-xl mx-auto px-4 pt-6">
          <header className="mb-6">
            <h1 className="text-3xl font-black italic text-slate-900 tracking-tighter">
              <span className="text-red-600">HOT</span>TRACK
            </h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sua Coleção Premium</p>
          </header>
          
          <StatsHeader stats={stats} />
          
          <div className="relative mb-6">
            <input 
              type="text" 
              placeholder="Pesquisar fabricante, modelo..."
              className="w-full pl-10 pr-4 py-4 bg-white border border-slate-200 rounded-3xl shadow-sm outline-none font-medium"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <svg className="absolute left-3.5 top-4.5 w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {filteredCars.map(car => (
              <CarCard key={car.id} car={car} onClick={() => { setEditingCar(car); setActiveTab('add'); }} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'add' && (
        <AddView 
          car={editingCar} 
          existingCars={cars}
          onSave={handleSaveCar} 
          onCancel={() => { setActiveTab('home'); setEditingCar(null); }} 
        />
      )}

      {activeTab === 'stats' && <StatsView stats={stats} cars={cars} />}

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 px-6 py-3 safe-bottom flex items-center justify-between z-50">
        <button onClick={() => setActiveTab('home')} className={`p-2 rounded-xl transition-all ${activeTab === 'home' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
        </button>
        
        <button 
          onClick={() => { setEditingCar(null); setActiveTab('add'); }} 
          className="bg-slate-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-slate-300 -mt-10 border-4 border-slate-50 active:scale-90 transition-transform"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"/></svg>
        </button>

        <button onClick={() => setActiveTab('stats')} className={`p-2 rounded-xl transition-all ${activeTab === 'stats' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
        </button>
      </nav>
    </div>
  );
};

export default App;