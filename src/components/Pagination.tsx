import React from 'react'

export default function Pagination({ page, totalPages, onPage }: { page: number; totalPages: number; onPage: (p: number) => void }) {
  return (
    <div className="pagination">
      <button className="page" onClick={() => onPage(Math.max(1, page - 1))} disabled={page === 1}>‹</button>
      {Array.from({ length: totalPages }).map((_, i) => (
        <button key={i} className={`page ${page === i + 1 ? 'active' : ''}`} onClick={() => onPage(i + 1)}>{i + 1}</button>
      ))}
      <button className="page" onClick={() => onPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}>›</button>
    </div>
  )
}
