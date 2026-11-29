import { Search } from 'lucide-react'

type SearchBarProps = {
  /** Omit `value`/`onChange` for an uncontrolled input (the Home page search box). */
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  ariaLabel?: string
}

export function SearchBar({ value, onChange, placeholder, ariaLabel }: SearchBarProps) {
  return (
    <div className="search-bar">
      <Search size={16} className="search-bar-icon" />
      <input
        type="text"
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        placeholder={placeholder ?? 'Search...'}
        aria-label={ariaLabel ?? placeholder ?? 'Search'}
      />
    </div>
  )
}

export default SearchBar
