import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import ProductDetails from './pages/ProductDetails'
import { useCart } from './context/CartContext'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import './index.css'
import ThemeToggle from './components/ThemeToggle'
import Icon from './components/Icon'
export default function App() {
  const { count } = useCart()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <a href="#content" className="skip button">
        Skip to content
      </a>
      <header>
        <nav>
          <Link className="brand" to="/">
            <img src="/bag.svg" alt="" />
            Cartiva
          </Link>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/wishlist" aria-label="Wishlist">
            <Icon name="heart" />
            <span className="nav-label">Wishlist</span>
          </NavLink>
          <NavLink to="/cart">
            <Icon name="cart" />
            Cart <span className="badge">{count}</span>
          </NavLink>
          <ThemeToggle />
        </nav>
      </header>
      <main id="content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>
        <div className="footer">
          <strong>© 2026 Cartiva</strong>
          <Link to="/">Browse products</Link>
        </div>
      </footer>
    </>
  )
}
