import useFetch from '../hooks/useFetch'
import RequestStatus from '../components/RequestStatus'
import ProductCard from '../components/ProductCard'
export default function Home() {
  const products = useFetch('')
  if (products.loading || products.error)
    return <RequestStatus request={products} label="products" />
  return (
    <>
      <h1>All products</h1>
      {products.data?.length ? (
        <div className="grid">
          {products.data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p>No products available.</p>
      )}
    </>
  )
}
