import { useEffect, useState } from 'react'
import { fetchProducts } from '../services/productService'
export default function useFetchProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    let isMounted = true
    fetchProducts()
      .then(res => {
        if (isMounted) setProducts(res.data.products)
      })
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false))
    return () => (isMounted = false)
  }, [])

  return { products, loading, error }
}
