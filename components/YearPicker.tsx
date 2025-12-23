
import React, { useRef, useEffect } from 'react';

interface YearPickerProps {
  value: number;
  onChange: (year: number) => void;
}

const YearPicker: React.FC<YearPickerProps> = ({ value, onChange }) => {
  const years = Array.from({ length: 60 }, (_, i) => new Date().getFullYear() + 2 - i);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory px-20 py-2 w-full">
        {years.map((year) => (
          <button
            key={year}
            type="button"
            onClick={() => onChange(year)}
            className={`snap-center flex-none w-14 h-14 rounded-2xl flex items-center justify-center font-bold transition-all ${
              value === year 
                ? 'bg-slate-900 text-white scale-110 shadow-lg' 
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {year}
          </button>
        ))}
      </div>
      <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-1">Deslize para selecionar o ano</div>
    </div>
  );
};

export default YearPicker;
