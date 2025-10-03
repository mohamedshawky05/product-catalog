import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from '../styles/Header.module.css'

export default function Header(){
  const loc = useLocation()
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}><Link to="/">ShopReact</Link></div>
        <nav className={styles.nav}>
          <Link className={loc.pathname === '/' ? styles.active : ''} to="/">Home</Link>
          <Link className={loc.pathname.startsWith('/products') ? styles.active : ''} to="/">Products</Link>
          <a href="#about" onClick={(e)=>{e.preventDefault(); window.scrollTo({top: document.body.scrollHeight, behavior:'smooth'})}}>About</a>
        </nav>
      </div>
    </header>
  )
}
