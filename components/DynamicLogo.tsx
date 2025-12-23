
import React from 'react';

interface DynamicLogoProps {
  type: 'marca' | 'fabricante' | 'pais' | 'serie' | 'adicionais';
  value: string;
  className?: string;
}

const DynamicLogo: React.FC<DynamicLogoProps> = ({ type, value, className = "w-6 h-6" }) => {
  if (!value) return <div className={`${className} bg-slate-100 rounded-md`} />;
  
  // Normalize filename (lowercase, kebab-case)
  const filename = value.toLowerCase().trim().replace(/\s+/g, '-');
  const extension = type === 'adicionais' ? 'svg' : 'png';
  const src = `/imagens/${type}/${filename}.${extension}`;

  return (
    <div className={`${className} flex items-center justify-center bg-white rounded shadow-sm border border-slate-100 overflow-hidden p-0.5`}>
      <img 
        src={src} 
        alt={value} 
        className="w-full h-full object-contain"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
          (e.target as HTMLImageElement).parentElement!.classList.add('bg-slate-50');
        }} 
      />
    </div>
  );
};

export default DynamicLogo;
