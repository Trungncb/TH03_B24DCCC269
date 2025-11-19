import React, { useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { state, dispatch } = useProducts()
  const navigate = useNavigate()
  const pid = Number(id)
  const p = state.products.find(x => x.id === pid)
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [urlInputVisible, setUrlInputVisible] = useState(false)
  const [urlValue, setUrlValue] = useState('')

  if (!p) return <div className="card">Product not found</div>

  function handleFileSelect() {
    fileRef.current?.click()
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      const data = reader.result as string
      dispatch({ type: 'update', payload: { ...p!, image: data } })
    }
    reader.readAsDataURL(f)
  }

  function saveUrlImage() {
  if (!urlValue) return
  dispatch({ type: 'update', payload: { ...p!, image: urlValue } })
    setUrlInputVisible(false)
    setUrlValue('')
  }

  function removeImage() {
  if (!confirm('Xóa ảnh sản phẩm?')) return
  dispatch({ type: 'update', payload: { ...p!, image: undefined } })
  }

  return (
    <div className="product-detail">
      <div className="card">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {p.image ? (
            <img src={p.image} alt={p.ten} style={{ width: 120, height: 120, borderRadius: 12, objectFit: 'cover' }} />
          ) : (
            <div style={{ width: 120, height: 120, borderRadius: 12, background: 'linear-gradient(135deg,#eef2ff,#f0f9ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, color: 'var(--primary)', fontWeight: 800 }}>
              {p.ten.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h2 style={{ margin: 0 }}>{p.ten}</h2>
            <div className="product-meta">{p.danhMuc} • {p.soLuong} items</div>
            <div style={{ marginTop: 8 }} className="price-badge">{p.gia.toLocaleString()} đ</div>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>{p.moTa}</div>

        <div style={{ marginTop: 12 }}>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={onFileChange} />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 10 }}>
            <button className="btn" onClick={handleFileSelect}>Đổi ảnh</button>
            <button className="btn" onClick={() => setUrlInputVisible(v => !v)}>{urlInputVisible ? 'Hủy URL' : 'Thêm URL'}</button>
            {p.image && <button className="btn" onClick={removeImage}>Xóa ảnh</button>}
          </div>
          {urlInputVisible && (
            <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
              <input placeholder="Đường dẫn ảnh" value={urlValue} onChange={e => setUrlValue(e.target.value)} style={{ flex: 1 }} />
              <button className="btn btn-primary" onClick={saveUrlImage}>Lưu URL</button>
            </div>
          )}
        </div>
      </div>

      <div className="meta card">
        <p><strong>Chi tiết</strong></p>
        <p><strong>Giá:</strong> {p.gia.toLocaleString()} đ</p>
        <p><strong>Số lượng:</strong> {p.soLuong}</p>
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <Link to={`/edit/${p.id}`}><button className="btn btn-primary">Sửa</button></Link>
          <button className="btn" onClick={() => { if (confirm('Xóa sản phẩm?')) { dispatch({ type: 'delete', payload: p.id }); navigate('/') } }}>Xóa</button>
        </div>
      </div>
    </div>
  )
}
