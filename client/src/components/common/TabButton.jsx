import React from 'react';

export default function TabButton({ id, label, active, onClick, icon }) {
  return (
    <button onClick={() => onClick(id)} className="flex flex-col items-center gap-1.5 transition-all">
      <span className={`text-2xl ${active ? 'opacity-100' : 'opacity-20 grayscale'}`}>{icon}</span>
      <span className={`text-[11px] font-bold ${active ? 'text-[#1F2937]' : 'text-gray-300'}`}>{label}</span>
      <div className={`w-1 h-1 rounded-full ${active ? 'bg-blue-600' : 'bg-transparent'}`} />
    </button>
  );
}