export default function CategoryFilter({ options, selected, onChange, className = '' }) {
  return (
    <div
      className={`flex items-center gap-2 flex-wrap ${className}`}
      role="group"
    >
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          aria-pressed={selected === opt.value}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 border whitespace-nowrap ${
            selected === opt.value
              ? 'bg-vv-green text-white border-vv-green shadow-sm'
              : 'bg-white text-vv-muted border-vv-border hover:text-vv-text hover:border-vv-green/40'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
