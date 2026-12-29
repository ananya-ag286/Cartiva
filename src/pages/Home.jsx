import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import RequestStatus from '../components/RequestStatus'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'
import { categoryName } from '../format'
export default function Home() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const category = params.get('category') || ''
  const categories = useFetch('/categories')
  const products = useFetch(
    category ? '/category/' + encodeURIComponent(category) : '',
  )
  function change(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  const results = (products.data || []).filter((item) =>
    item.title.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const sort = params.get('sort') || ''
  if (sort === 'low') results.sort((a, b) => a.price - b.price)
  if (sort === 'high') results.sort((a, b) => b.price - a.price)
  return (
    <>
      <div className="row between toolbar">
        <h1>Shop Products</h1>
        <label className="search">
          <Icon name="search" />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search products..."
            value={query}
            onChange={(e) => change('q', e.target.value)}
          />
        </label>
      </div>
      <div className="row between filters">
        <div className="row categories">
          <button
            aria-pressed={!category}
            onClick={() => change('category', '')}
          >
            All Categories
          </button>
          {categories.data?.map((name) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => change('category', name)}
            >
              {categoryName(name)}
            </button>
          ))}
        </div>
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => change('sort', e.target.value)}
        >
          <option value="">Sort by: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      {(categories.error ||
        (!categories.loading && !categories.data?.length)) && (
        <RequestStatus request={categories} label="categories" />
      )}
      {products.loading || products.error ? (
        <RequestStatus request={products} label="products" />
      ) : results.length ? (
        <div className="grid">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <section className="message">
          <h2>
            {query || category
              ? 'No matching products'
              : 'No products available.'}
          </h2>
          <button onClick={() => setParams({})}>Clear filters</button>
        </section>
      )}
    </>
  )
}
