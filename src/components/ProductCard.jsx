import React from 'react'
import { Link } from 'react-router-dom'
import styles from '../styles/ProductCard.module.css'

export default function ProductCard({ product }){
  return (
    <article className={styles.card}>
      <img src={product.image} alt={product.title} className={styles.img}/>
      <div className={styles.body}>
        <h4 className={styles.title}>{product.title.length > 60 ? product.title.slice(0,57)+'...' : product.title}</h4>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <Link to={`/products/${product.id}`} className={styles.btn}>View Details</Link>
      </div>
    </article>
  )
}
