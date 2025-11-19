import React, { createContext, useReducer, useContext, ReactNode } from 'react'
import { Product } from '../types'
import { initialProducts } from '../data'

type State = { products: Product[] }

type Action =
  | { type: 'add'; payload: Product }
  | { type: 'update'; payload: Product }
  | { type: 'delete'; payload: number }

const initialState: State = { products: initialProducts }

const ProductContext = createContext<{
  state: State
  dispatch: React.Dispatch<Action>
  nextId: () => number
} | null>(null)

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return { products: [action.payload, ...state.products] }
    case 'update':
      return { products: state.products.map(p => (p.id === action.payload.id ? action.payload : p)) }
    case 'delete':
      return { products: state.products.filter(p => p.id !== action.payload) }
    default:
      return state
  }
}

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const nextId = () => (state.products.length ? Math.max(...state.products.map(p => p.id)) + 1 : 1)

  return (
    <ProductContext.Provider value={{ state, dispatch, nextId }}>
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within ProductProvider')
  return ctx
}
