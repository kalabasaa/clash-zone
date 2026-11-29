import { useEffect, useRef, useState } from 'react'
import { ArrowDownAZ, ArrowUpAZ, ChevronDown } from 'lucide-react'

export type SortDirection = 'asc' | 'desc'

export type SortOption<T extends string = string> = {
  value: T
  label: string
}

type SortButtonProps<T extends string> = {
  options: SortOption<T>[]
  value: T
  direction: SortDirection
  onChange: (value: T, direction: SortDirection) => void
}

export function SortButton<T extends string>({ options, value, direction, onChange }: SortButtonProps<T>) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const activeOption = options.find((o) => o.value === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    const onClickAway = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClickAway)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClickAway)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const selectOption = (optionValue: T) => {
    if (optionValue === value) {
      onChange(optionValue, direction === 'asc' ? 'desc' : 'asc')
    } else {
      onChange(optionValue, 'asc')
    }
    setOpen(false)
  }

  return (
    <div className="sort-button" ref={rootRef}>
      <button
        type="button"
        className="sort-button-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {direction === 'asc' ? <ArrowUpAZ size={16} /> : <ArrowDownAZ size={16} />}
        <span>{activeOption?.label ?? 'Sort'}</span>
        <ChevronDown size={14} className={`sort-button-chevron ${open ? 'is-open' : ''}`} />
      </button>

      {open && (
        <ul className="sort-button-menu" role="listbox">
          {options.map((option) => {
            const isActive = option.value === value
            return (
              <li key={option.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`sort-button-option ${isActive ? 'is-active' : ''}`}
                  onClick={() => selectOption(option.value)}
                >
                  <span>{option.label}</span>
                  {isActive && (
                    direction === 'asc' ? <ArrowUpAZ size={14} /> : <ArrowDownAZ size={14} />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default SortButton