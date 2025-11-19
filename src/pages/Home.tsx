import React, { useMemo, useState } from 'react'
import ProductList from '../components/ProductList'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'
import Pagination from '../components/Pagination'
import { useProducts } from '../context/ProductContext'
import { Category } from '../types'

const PAGE_SIZE = 6

export default function Home() {
  const { state } = useProducts()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'Tất cả' | Category>('Tất cả')
  const [min, setMin] = useState<number | ''>('')
  const [max, setMax] = useState<number | ''>('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = [...state.products]
    if (query) list = list.filter(p => p.ten.toLowerCase().includes(query.toLowerCase()))
    if (category !== 'Tất cả') list = list.filter(p => p.danhMuc === category)
    if (min !== '') list = list.filter(p => p.gia >= Number(min))
    if (max !== '') list = list.filter(p => p.gia <= Number(max))
    return list
  }, [state.products, query, category, min, max])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      <div className="toolbar">
        <SearchBar value={query} onChange={v => { setQuery(v); setPage(1) }} />
        <FilterBar
          category={category}
          onCategory={c => { setCategory(c); setPage(1) }}
          min={min}
          max={max}
          onMin={v => { setMin(v); setPage(1) }}
          onMax={v => { setMax(v); setPage(1) }}
        />
        <div style={{ marginLeft: 'auto' }}>
          <a href="/add"><button className="btn btn-primary">Thêm sản phẩm</button></a>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 12 }}>
        <strong>Tổng:</strong> {filtered.length} sản phẩm — <strong>Trang</strong> {page}/{totalPages}
      </div>

      <ProductList products={visible} />

      <Pagination page={page} totalPages={totalPages} onPage={setPage} />
    </div>
  )
}
