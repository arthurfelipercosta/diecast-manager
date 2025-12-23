
import React, { useState, useRef, useEffect } from 'react';
import { Car } from '../types';
import { identifyCarFromImage } from '../services/geminiService';

interface CarModalProps {
  car?: Car | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (car: Omit<Car, 'id' | 'createdAt'> & { id?: string }) => void;
  onDelete?: (id: string) => void;
}

const CarModal: React.FC<CarModalProps> = ({ car, isOpen, onClose, onSave, onDelete }) => {
  const [formData, setFormData] = useState<Partial<Car>>({
    marca: 'Hot Wheels',
    nome: '',
    ano: new Date().getFullYear(),
    codigo: '',
    serie: '',
    tipoSerie: '',
    // Initialize numeric fields to 0 instead of empty string
    numeroNaSerie: 0,
    totalNaSerie: 0,
    numeroNoAno: 0,
    totalNoAno: 0,
    pais: 'Brasil',
    dono: '',
    precoVenda: 0,
    corSimplificada: '',
    cor: '',
    borrachudo: false,
    custom: false,
    treasureHunt: false,
    guardado: '',
    produto: '',
    newModel: false,
    aVenda: false,
    imageUrl: ''
  });
  
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (car) {
      setFormData(car);
    } else {
      setFormData({
        marca: 'Hot Wheels',
        nome: '',
        ano: new Date().getFullYear(),
        codigo: '',
        serie: '',
        tipoSerie: '',
        // Initialize numeric fields to 0 instead of empty string
        numeroNaSerie: 0,
        totalNaSerie: 0,
        numeroNoAno: 0,
        totalNoAno: 0,
        pais: 'Brasil',
        dono: '',
        precoVenda: 0,
        corSimplificada: '',
        cor: '',
        borrachudo: false,
        custom: false,
        treasureHunt: false,
        guardado: '',
        produto: '',
        newModel: false,
        aVenda: false,
        imageUrl: ''
      });
    }
  }, [car, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      setFormData(prev => ({ ...prev, imageUrl: base64 }));
      
      setIsScanning(true);
      const aiResult = await identifyCarFromImage(base64);
      if (aiResult) {
        setFormData(prev => ({
          ...prev,
          ...aiResult,
          imageUrl: base64
        }));
      }
      setIsScanning(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.marca) return;
    onSave(formData as any);
  };

  const CheckboxField = ({ label, field }: { label: string, field: keyof Car }) => (
    <label className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
      <input 
        type="checkbox" 
        checked={!!formData[field]} 
        onChange={e => setFormData({...formData, [field]: e.target.checked})}
        className="w-5 h-5 text-indigo-600 rounded-lg focus:ring-indigo-500 border-slate-300"
      />
      <span className="text-sm font-bold text-slate-700">{label}</span>
    </label>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
        <div className="p-4 border-b flex items-center justify-between bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-slate-800">{car ? 'Editar Carrinho' : 'Novo na Coleção'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6">
          {/* Photo Section */}
          <div className="relative aspect-video w-full bg-slate-100 rounded-2xl overflow-hidden border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer group"
               onClick={() => fileInputRef.current?.click()}>
            {formData.imageUrl ? (
              <img src={formData.imageUrl} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                </svg>
                <p className="mt-2 text-sm text-slate-400 font-bold uppercase tracking-tighter">Toque para Fotografar e Analisar</p>
              </div>
            )}
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" capture="environment" onChange={handleFileChange} />
            {isScanning && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 font-black text-indigo-600 animate-pulse tracking-widest uppercase text-xs">Analisando Modelo...</p>
              </div>
            )}
          </div>

          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b pb-2">Informações Básicas</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nome do Modelo</label>
                <input required type="text" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Ex: Nissan Skyline R34" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Marca</label>
                <input type="text" value={formData.marca} onChange={e => setFormData({...formData, marca: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" placeholder="Ex: Hot Wheels" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Ano</label>
                <input type="number" value={formData.ano} onChange={e => setFormData({...formData, ano: parseInt(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Código</label>
                <input type="text" value={formData.codigo} onChange={e => setFormData({...formData, codigo: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" placeholder="Ex: FYB45" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Preço Venda (R$)</label>
                <input type="number" step="0.01" value={formData.precoVenda} onChange={e => setFormData({...formData, precoVenda: parseFloat(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b pb-2">Detalhes da Série</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Série</label>
                <input type="text" value={formData.serie} onChange={e => setFormData({...formData, serie: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" placeholder="Ex: HW J-Imports" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Tipo da Série</label>
                <input type="text" value={formData.tipoSerie} onChange={e => setFormData({...formData, tipoSerie: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nº na Série</label>
                <input type="text" value={formData.numeroNaSerie || 0} onChange={e => setFormData({...formData, numeroNaSerie: parseInt(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" placeholder="1/10" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nº no Ano</label>
                <input type="text" value={formData.numeroNoAno || 0} onChange={e => setFormData({...formData, numeroNoAno: parseInt(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" placeholder="45/250" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Total no Ano</label>
                <input type="text" value={formData.totalNoAno || 0} onChange={e => setFormData({...formData, totalNoAno: parseInt(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b pb-2">Atributos e Status</h3>
            <div className="grid grid-cols-2 gap-3">
              <CheckboxField label="Treasure Hunt" field="treasureHunt" />
              <CheckboxField label="Pneu de Borracha" field="borrachudo" />
              <CheckboxField label="Custom" field="custom" />
              <CheckboxField label="New Model" field="newModel" />
              <CheckboxField label="À Venda" field="aVenda" />
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b pb-2">Logística e Cores</h3>
            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Guardado Em</label>
                <input type="text" value={formData.guardado} onChange={e => setFormData({...formData, guardado: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" placeholder="Ex: Gaveta 1" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Dono</label>
                <input type="text" value={formData.dono} onChange={e => setFormData({...formData, dono: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Cor Simplificada</label>
                <input type="text" value={formData.corSimplificada} onChange={e => setFormData({...formData, corSimplificada: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Cor Detalhada</label>
                <input type="text" value={formData.cor} onChange={e => setFormData({...formData, cor: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Produto / Tags</label>
                <input type="text" value={formData.produto} onChange={e => setFormData({...formData, produto: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none" />
              </div>
            </div>
          </section>

          <div className="flex gap-3 pt-6 sticky bottom-0 bg-white border-t mt-4">
            {car && onDelete && (
              <button 
                type="button"
                onClick={() => car.id && onDelete(car.id)}
                className="flex-none p-4 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
            <button 
              type="submit" 
              className="flex-1 bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-black active:scale-[0.98] transition-all uppercase tracking-widest text-sm"
            >
              {car ? 'Salvar Alterações' : 'Adicionar à Coleção'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CarModal;