
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchProductById } from '../services/productService'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'


export default function ProductDetailsPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)


  useEffect(() => {
    fetchProductById(id)
      .then(res => setProduct(res.data))
      .catch(() => setError('Failed to load product'))
      .finally(() => setLoading(false))
  }, [id])


  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />


  return (
    <div className="container">
      <Link to="/">← Back to all products</Link>
      <div className="card product-detail">
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} />
      <div className="card-body">
        <h3 className='card-title'>{product.description}</h3>
      <p className='card-price'>${product.price}</p>
      </div>
      
      </div>
     
    </div>
  )
}

