import { ChevronLeft, ChevronRight } from 'lucide-react'

type PaginationProps = {
  page: number
  totalPages: number
  totalItems: number
  pageSize: number
  onChange: (page: number) => void
}

/** Page numbers to show: first, last, the current page and its neighbours, with gaps as `null`. */
function getPageItems(page: number, totalPages: number): (number | null)[] {
  const wanted = new Set([1, totalPages, page - 1, page, page + 1])
  const pages = [...wanted].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b)
  const items: (number | null)[] = []
  pages.forEach((p, i) => {
    if (i > 0 && p - pages[i - 1] > 1) items.push(null)
    items.push(p)
  })
  return items
}

export function Pagination({ page, totalPages, totalItems, pageSize, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const first = (page - 1) * pageSize + 1
  const last = Math.min(page * pageSize, totalItems)

  return (
    <nav className="pagination" aria-label="Pagination">
      <p className="pagination-summary">
        Showing {first}–{last} of {totalItems}
      </p>
      <ul className="pagination-list">
        <li>
          <button
            type="button"
            className="pagination-btn pagination-step"
            onClick={() => onChange(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>
        </li>
        {getPageItems(page, totalPages).map((item, i) =>
          item === null ? (
            <li key={`gap-${i}`} className="pagination-gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item} className="pagination-number">
              <button
                type="button"
                className={`pagination-btn ${item === page ? 'is-active' : ''}`}
                onClick={() => onChange(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
              >
                {item}
              </button>
            </li>
          ),
        )}
        <li className="pagination-compact">
          Page {page} of {totalPages}
        </li>
        <li>
          <button
            type="button"
            className="pagination-btn pagination-step"
            onClick={() => onChange(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Pagination
