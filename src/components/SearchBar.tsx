interface SearchBarProps {
  value: string;
  onSearchChange: (value: string) => void;
}

export function SearchBar({ value, onSearchChange }: SearchBarProps) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="Rechercher par titre…"
      aria-label="Rechercher une tâche par titre"
      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
    />
  );
}