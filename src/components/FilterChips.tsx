export function FilterChips({ options, value, onChange }: { options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold transition ${active ? 'border-ink bg-ink text-white' : 'border-border bg-white text-slate-600'}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
