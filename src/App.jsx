import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import NotFound from './pages/NotFound'
export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <header>
        <nav>
          <Link to="/">Cartiva</Link>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<h1>Products</h1>} />
          <Route path="/product/:id" element={<h1>Product details</h1>} />
          <Route path="/cart" element={<h1>Shopping cart</h1>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
