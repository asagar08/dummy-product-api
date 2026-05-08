
import axios from 'axios'

const API_URL = 'https://dummyjson.com/products'
export const fetchProducts = () => axios.get(API_URL)
export const fetchProductById = id => axios.get(`${API_URL}/${id}`)
