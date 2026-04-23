export default function TabButton({ id, label, active, onClick, icon: Icon }) {
  return (
    <button
      onClick={() => onClick(id)}
      className={`flex flex-col items-center gap-1 px-5 py-2 rounded-2xl transition-all duration-300 ${
        active ? 'bg-[#1F2937]' : 'bg-transparent'
      }`}
    >
      <Icon
        size={20}
        strokeWidth={active ? 2.5 : 1.8}
        className={`transition-colors duration-300 ${active ? 'text-white' : 'text-gray-400'}`}
      />
      <span
        className={`text-[11px] font-semibold tracking-tight transition-colors duration-300 ${
          active ? 'text-white' : 'text-gray-400'
        }`}
      >
        {label}
      </span>
    </button>
  );
}
