import React from 'react'
import { Product } from '../types'
import ProductCard from './ProductCard'

export default function ProductList({ products }: { products: Product[] }) {
  if (!products.length) return <div className="card">No products found</div>
  return (
    <div className="grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
