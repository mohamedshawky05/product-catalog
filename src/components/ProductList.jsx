import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import styles from '../styles/ProductList.module.css'

export default function ProductList(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    setLoading(true)
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if(!res.ok) throw new Error('Network response not ok')
        return res.json()
      })
      .then(data => { setProducts(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  return (
    <section>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h1>Discover products you love</h1>
          <p>Small, fast, and responsive product catalog built with React.</p>
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Products</h2>

      {loading && <p>Loading products...</p>}
      {error && <p style={{color:'red'}}>Error: {error}</p>}

      <div className={styles.grid}>
        {products.slice(0,12).map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <section id="about" className={styles.about}>
        <h3>About this demo</h3>
        <p>This demo uses the Fake Store API to show products and a details page. Responsive using CSS Grid and Flexbox.</p>
      </section>
    </section>
  )
}
