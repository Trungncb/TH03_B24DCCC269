import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetail from './context/ProductDetail'
import AddEditProduct from './context/AddEditProduct'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Product Manager (TH03)</h1>
        <nav>
          <Link to="/">Home</Link> {' | '}
          <Link to="/add">Add product</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/add" element={<AddEditProduct />} />
        <Route path="/edit/:id" element={<AddEditProduct />} />
      </Routes>
    </div>
  )
}
