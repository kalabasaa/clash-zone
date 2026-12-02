import { Search } from 'lucide-react'

type SearchBarProps = {
  value?: string
  onChange?: (value: string) => void
  onSubmit?: () => void
  placeholder?: string
  ariaLabel?: string
}

export function SearchBar({ value, onChange, onSubmit, placeholder, ariaLabel }: SearchBarProps) {
  return (
    <div className="search-bar">
      <Search size={16} className="search-bar-icon" />
      <input
        type="text"
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        onKeyDown={
          onSubmit
            ? (e) => {
                if (e.key === 'Enter') onSubmit()
              }
            : undefined
        }
        enterKeyHint={onSubmit ? 'search' : undefined}
        placeholder={placeholder ?? 'Search...'}
        aria-label={ariaLabel ?? placeholder ?? 'Search'}
      />
    </div>
  )
}

export default SearchBar