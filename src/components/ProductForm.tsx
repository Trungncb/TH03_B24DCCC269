import React, { useState } from 'react'
import { Product, Category } from '../types'

const CATS: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác']

export default function ProductForm({
  initial,
  onSubmit,
  onCancel
}: {
  initial?: Product
  onSubmit: (p: Omit<Product, 'id'> | Product) => void
  onCancel: () => void
}) {
  const [ten, setTen] = useState(initial?.ten ?? '')
  const [danhMuc, setDanhMuc] = useState<Category>(initial?.danhMuc ?? 'Điện tử')
  const [gia, setGia] = useState<number | ''>(initial?.gia ?? '')
  const [soLuong, setSoLuong] = useState<number | ''>(initial?.soLuong ?? '')
  const [moTa, setMoTa] = useState(initial?.moTa ?? '')
  const [image, setImage] = useState<string | undefined>(initial?.image)
  const [errors, setErrors] = useState<Record<string,string>>({})

  function validate() {
    const e: Record<string,string> = {}
    if (!ten || ten.trim().length < 3) e.ten = 'Tên phải ít nhất 3 ký tự'
    if (gia === '' || Number(gia) <= 0 || Number.isNaN(Number(gia))) e.gia = 'Giá phải là số dương'
    if (soLuong === '' || !Number.isInteger(Number(soLuong)) || Number(soLuong) < 0) e.soLuong = 'Số lượng phải là số nguyên không âm'
    if (!danhMuc) e.danhMuc = 'Chọn danh mục'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const payload = {
      ten: ten.trim(),
      danhMuc,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
      image: image ?? undefined
    }
    onSubmit(initial ? { ...(initial as Product), ...payload } : payload)
  }

  return (
    <form onSubmit={submit} className="card">
      <div>
        <label>Tên</label>
        <input value={ten} onChange={e => setTen(e.target.value)} />
        {errors.ten && <div className="error">{errors.ten}</div>}
      <div>
        <label>Mô tả</label>
        <textarea value={moTa} onChange={e => setMoTa(e.target.value)} />
      </div>

      <div>
        <label>Ảnh (URL hoặc upload)</label>
        <input placeholder="Image URL" value={image ?? ''} onChange={e => setImage(e.target.value || undefined)} />
        <input type="file" accept="image/*" onChange={e => {
          const f = e.target.files?.[0]
          if (!f) return
          const reader = new FileReader()
          reader.onload = () => { setImage(reader.result as string) }
          reader.readAsDataURL(f)
        }} />
        {image && <img src={image} alt="preview" style={{ width: '100%', marginTop: 8, borderRadius: 8 }} />}
      </div>
        <select value={danhMuc} onChange={e => setDanhMuc(e.target.value as Category)}>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}
      </div>

      <div>
        <label>Giá (VNĐ)</label>
        <input value={gia as any} onChange={e => setGia(e.target.value ? Number(e.target.value) : '')} />
        {errors.gia && <div className="error">{errors.gia}</div>}
      </div>

      <div>
        <label>Số lượng</label>
        <input value={soLuong as any} onChange={e => setSoLuong(e.target.value ? Number(e.target.value) : '')} />
        {errors.soLuong && <div className="error">{errors.soLuong}</div>}
      </div>

      <div>
        <label>Mô tả</label>
        <textarea value={moTa} onChange={e => setMoTa(e.target.value)} />
      </div>

      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>Hủy</button>
        <button type="submit" className="btn btn-primary">Lưu</button>
      </div>
    </form>
  )
}
