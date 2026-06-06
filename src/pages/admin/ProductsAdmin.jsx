import { products } from "../../data/products";

function ProductsAdmin() {
  return (
    <div>
      <h1>Gestión de Productos</h1>

      <div className="admin-table">
        <div className="admin-table-header">
          <span>ID</span>
          <span>Producto</span>
          <span>Marca</span>
          <span>Precio</span>
        </div>

        {products.map((product) => (
          <div key={product.id} className="admin-table-row">
            <span>{product.id}</span>
            <span>{product.name}</span>
            <span>{product.brand}</span>
            <span>ARS {product.price.toLocaleString("es-AR")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsAdmin;