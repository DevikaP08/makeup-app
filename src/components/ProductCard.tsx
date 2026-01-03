import { Product } from "../types/Product"

interface Props {
  product: Product
}

const ProductCard = ({ product }: Props) => {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <p>Category: {product.category}</p>
    </div>
  )
}

export default ProductCard
