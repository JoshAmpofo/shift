export default function BigButton({ onClick, className = '', children }) {
  return (
    <button
      onClick={onClick}
      className={`min-h-[64px] w-full rounded-2xl px-6 text-lg font-semibold shadow-sm active:scale-[0.99] transition ${className}`}
    >
      {children}
    </button>
  )
}
