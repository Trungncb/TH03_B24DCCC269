import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductForm from '../components/ProductForm'
import { useProducts } from '../context/ProductContext'

export default function AddEditProduct() {
  const { id } = useParams()
  const { state, dispatch, nextId } = useProducts()
  const navigate = useNavigate()
  const editingId = id ? Number(id) : null
  const product = editingId ? state.products.find(p => p.id === editingId) : undefined

  return (
    <div>
      <h2>{product ? 'Edit product' : 'Add product'}</h2>
      <ProductForm
        initial={product}
        onSubmit={(values) => {
          if (product) {
            dispatch({ type: 'update', payload: { ...values, id: product.id } })
          } else {
            dispatch({ type: 'add', payload: { ...values, id: nextId() } })
          }
          navigate('/')
        }}
        onCancel={() => navigate(-1)}
      />
    </div>
  )
}
