import React from 'react'
import { Product } from '../types'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card product-card">
      {product.image ? (
        <img className="product-image" src={product.image} alt={product.ten} />
      ) : (
        <div className="product-thumb">{product.ten.charAt(0).toUpperCase()}</div>
      )}

      <div>
        <h3 className="product-title">{product.ten}</h3>
        <div className="product-meta">{product.danhMuc} • Qty: {product.soLuong}</div>
        <div className="price-badge">{product.gia.toLocaleString()} đ</div>
        <p className="product-desc">{product.moTa}</p>
      </div>

      <div className="card-actions">
        <Link to={`/products/${product.id}`}><button className="btn">Xem</button></Link>
        <Link to={`/edit/${product.id}`}><button className="btn btn-primary">Sửa</button></Link>
      </div>
    </div>
  )
}
