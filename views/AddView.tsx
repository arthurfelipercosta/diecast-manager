
import React, { useState, useEffect, useRef } from 'react';
import { Car, THType } from '../types';
import YearPicker from '../components/YearPicker';
import DynamicLogo from '../components/DynamicLogo';
import { identifyCarFromImage } from '../services/geminiService';

interface AddViewProps {
  car?: Car | null;
  existingCars: Car[];
  onSave: (car: Partial<Car>) => void;
  onCancel: () => void;
}

const AddView: React.FC<AddViewProps> = ({ car, existingCars, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Car>>({
    marca: 'Hot Wheels',
    fabricante: '',
    nome: '',
    ano: new Date().getFullYear(),
    thType: 'none',
    precoVenda: 0,
    numeroNaSerie: 1,
    totalNaSerie: 10,
    numeroNoAno: 1,
    totalNoAno: 250,
    pais: '',
    borrachudo: false,
    imageUrl: ''
  });

  const [isScanning, setIsScanning] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Auto-link manufacturer to country
  useEffect(() => {
    if (formData.fabricante) {
      const match = existingCars.find(c => c.fabricante === formData.fabricante);
      if (match && !formData.pais) {
        setFormData(prev => ({ ...prev, pais: match.pais }));
      }
    }
  }, [formData.fabricante]);

  useEffect(() => {
    if (car) setFormData(car);
  }, [car]);

  const handleScan = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      const base64 = evt.target?.result as string;
      setFormData(p => ({ ...p, imageUrl: base64 }));
      setIsScanning(true);
      const ai = await identifyCarFromImage(base64);
      if (ai) setFormData(p => ({ ...p, ...ai, imageUrl: base64 }));
      setIsScanning(false);
    };
    reader.readAsDataURL(file);
  };

  const InputWithLogo = ({ label, field, type, placeholder }: any) => (
    <div className="space-y-1.5">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{label}</label>
      <div className="flex gap-2">
        <DynamicLogo type={type} value={formData[field] as string} className="w-12 h-12 flex-none" />
        <input 
          list={`${field}-list`}
          value={formData[field] as string}
          onChange={e => setFormData({...formData, [field]: e.target.value})}
          placeholder={placeholder}
          className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-slate-900 shadow-sm font-bold text-sm"
        />
        <datalist id={`${field}-list`}>
          {Array.from(new Set(existingCars.map(c => c[field as keyof Car] as string))).map(v => <option key={v} value={v} />)}
        </datalist>
      </div>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto px-4 pt-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-slate-900 uppercase italic">Cadastrar Item</h2>
        <button onClick={onCancel} className="text-sm font-bold text-slate-400">Cancelar</button>
      </div>

      <div 
        className="relative aspect-video rounded-3xl bg-slate-200 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden mb-8 group active:scale-95 transition-all"
        onClick={() => fileRef.current?.click()}
      >
        {formData.imageUrl ? (
          <img src={formData.imageUrl} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center">
             <div className="bg-white p-4 rounded-full shadow-xl mb-2 mx-auto w-fit">
                <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
             </div>
             <span className="text-xs font-black text-slate-500 uppercase tracking-tighter">Capturar e Analisar</span>
          </div>
        )}
        <input type="file" ref={fileRef} className="hidden" accept="image/*" capture="environment" onChange={handleScan} />
        {isScanning && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-center text-white">
            <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4" />
            <p className="font-black uppercase tracking-widest text-xs animate-pulse">Inteligência Artificial Lendo...</p>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <InputWithLogo label="Marca" field="marca" type="marca" placeholder="Hot Wheels..." />
        <InputWithLogo label="Fabricante" field="fabricante" type="fabricante" placeholder="Nissan, Ferrari..." />
        
        <div className="space-y-1.5">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nome do Modelo</label>
          <input 
            value={formData.nome}
            onChange={e => setFormData({...formData, nome: e.target.value})}
            className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl outline-none shadow-sm font-black text-lg text-slate-900"
            placeholder="Skyline GT-R (R34)..."
          />
        </div>

        <YearPicker value={formData.ano || 2024} onChange={y => setFormData({...formData, ano: y})} />

        <div className="grid grid-cols-2 gap-4">
           <InputWithLogo label="País" field="pais" type="pais" placeholder="Itália, Japão..." />
           <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Preço (R$)</label>
              <input type="number" step="0.01" value={formData.precoVenda} onChange={e => setFormData({...formData, precoVenda: parseFloat(e.target.value)})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm font-black text-slate-900" />
           </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Edição Treasure Hunt</label>
          <div className="grid grid-cols-3 gap-2">
            {(['none', 'regular', 'super'] as THType[]).map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({...formData, thType: type})}
                className={`py-3 rounded-2xl border flex flex-col items-center gap-1 transition-all ${
                  formData.thType === type ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-400'
                }`}
              >
                <DynamicLogo type="adicionais" value={type === 'none' ? 'none' : type === 'regular' ? 'regular' : 'super'} className="w-5 h-5" />
                <span className="text-[9px] font-black uppercase">{type === 'none' ? 'Básico' : type}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Série N°</label>
            <div className="flex items-center gap-2">
              <input type="number" value={formData.numeroNaSerie} onChange={e => setFormData({...formData, numeroNaSerie: parseInt(e.target.value)})} className="w-full px-3 py-3 bg-white border border-slate-200 rounded-xl text-center font-bold" />
              <span className="text-slate-300">/</span>
              <input type="number" value={formData.totalNaSerie} onChange={e => setFormData({...formData, totalNaSerie: parseInt(e.target.value)})} className="w-full px-3 py-3 bg-white border border-slate-200 rounded-xl text-center font-bold" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Ano N°</label>
            <div className="flex items-center gap-2">
              <input type="number" value={formData.numeroNoAno} onChange={e => setFormData({...formData, numeroNoAno: parseInt(e.target.value)})} className="w-full px-3 py-3 bg-white border border-slate-200 rounded-xl text-center font-bold" />
              <span className="text-slate-300">/</span>
              <input type="number" value={formData.totalNoAno} onChange={e => setFormData({...formData, totalNoAno: parseInt(e.target.value)})} className="w-full px-3 py-3 bg-white border border-slate-200 rounded-xl text-center font-bold" />
            </div>
          </div>
        </div>

        <button 
          onClick={() => onSave(formData)}
          className="w-full bg-slate-900 text-white font-black py-5 rounded-3xl shadow-2xl shadow-slate-300 active:scale-95 transition-all uppercase tracking-widest mt-4"
        >
          Confirmar Registro
        </button>
      </div>
    </div>
  );
};

export default AddView;
