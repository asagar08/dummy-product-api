
import { useState } from 'react'
import useFetchProducts from '../hooks/useFetchProducts'
import ProductGrid from '../components/ProductGrid'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { useTheme } from '../context/ThemeContext'

import '../styles/global.css'
import '../styles/layout.css'


export default function ProductsPage() {
  const { products, loading, error } = useFetchProducts()
  const { toggleTheme } = useTheme()
  const [search, setSearch] = useState('')

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  return (
    <div className="container">
      <header className="header">
        <h1 className="">Products</h1>
        <button className='theme-btn' onClick={toggleTheme}>Toggle Theme</button>
      </header>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <ProductGrid products={filteredProducts} />
    </div>
  )
}
