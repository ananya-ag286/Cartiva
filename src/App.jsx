import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import './index.css'
import Icon from './components/Icon'
export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <header>
        <nav>
          <Link className="brand" to="/">
            <img src="/bag.svg" alt="" />
            Cartiva
          </Link>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/cart">
            <Icon name="cart" />
            Cart
          </NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<h1>Product details</h1>} />
          <Route path="/cart" element={<h1>Shopping cart</h1>} />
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
