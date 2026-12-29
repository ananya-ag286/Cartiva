import useFetch from '../hooks/useFetch'
import RequestStatus from '../components/RequestStatus'
export default function Home() {
  const products = useFetch('')
  if (products.loading || products.error)
    return <RequestStatus request={products} label="products" />
  return (
    <>
      <h1>All products</h1>
      {products.data?.length ? (
        <ul>
          {products.data.map((product) => (
            <li key={product.id}>{product.title}</li>
          ))}
        </ul>
      ) : (
        <p>No products available.</p>
      )}
    </>
  )
}
