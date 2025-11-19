import React from 'react'
import { Category } from '../types'

const CATS: (Category | 'Tất cả')[] = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác']

export default function FilterBar({
  category,
  onCategory,
  min,
  max,
  onMin,
  onMax
}: {
  category: 'Tất cả' | Category
  onCategory: (c: 'Tất cả' | Category) => void
  min: number | ''
  max: number | ''
  onMin: (v: number | '') => void
  onMax: (v: number | '') => void
}) {
  return (
    <div className="filter-bar">
      <select value={category} onChange={e => onCategory(e.target.value as any)}>
        {CATS.map(c => (<option key={c} value={c}>{c}</option>))}
      </select>
      <input placeholder="Giá từ" value={min as any} onChange={e => onMin(e.target.value ? Number(e.target.value) : '')} />
      <input placeholder="Đến" value={max as any} onChange={e => onMax(e.target.value ? Number(e.target.value) : '')} />
    </div>
  )
}
