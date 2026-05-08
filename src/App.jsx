
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import ProductsPage from './pages/ProductsPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
      </Routes>
    </ThemeProvider>
  )
}
