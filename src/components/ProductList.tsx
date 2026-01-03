import { Product } from "../types/Product"

interface Props {
  onAddToCart: (product: Product) => void
}

const ProductList = ({ onAddToCart }: Props) => {
  const dummyProducts: Product[] = [
    { id: "1", name: "Face Cream", price: 299, category: "skincare" },
    { id: "2", name: "Lipstick", price: 499, category: "makeup" },
  ]

  return (
    <div>
      {dummyProducts.map((product) => (
        <div key={product.id}>
          <p>{product.name}</p>
          <button onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  )
}

export default ProductList
