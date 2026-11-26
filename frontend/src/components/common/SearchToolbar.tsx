type FilterOption = { value: string; label: string }

export function SearchToolbar({ value, onChange, placeholder, count, filterValue, onFilterChange, filterOptions }: { value: string; onChange: (value: string) => void; placeholder: string; count?: number; filterValue?: string; onFilterChange?: (value: string) => void; filterOptions?: FilterOption[] }) {
  return <div className="toolbar"><div className="search-box"><span>⌕</span><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /><kbd>⌘ K</kbd></div>{filterOptions && onFilterChange && <select className="filter-select" value={filterValue ?? ''} onChange={(event) => onFilterChange(event.target.value)} aria-label="Filter by role">{filterOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select>}{count !== undefined && <span className="results-count">{count} results</span>}</div>
}
