import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import styles from '../styles/ProductDetails.module.css'

export default function ProductDetails(){
  const { id } = useParams()
  const nav = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    setLoading(true)
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if(!res.ok) throw new Error('Failed to fetch product')
        return res.json()
      })
      .then(data => { setProduct(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [id])

  if(loading) return <p>Loading...</p>
  if(error) return <p style={{color:'red'}}>Error: {error}</p>
  if(!product) return <p>Product not found</p>

  return (
    <div className={styles.wrapper}>
      <button className={styles.back} onClick={()=>nav(-1)}>← Back</button>
      <div className={styles.container}>
        <img src={product.image} alt={product.title} className={styles.image}/>
        <div className={styles.info}>
          <h2>{product.title}</h2>
          <p className={styles.category}>{product.category}</p>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p className={styles.desc}>{product.description}</p>
          <div style={{marginTop:'1rem'}}>
            <button className={styles.add}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
