function CreateProduct() {
  return (
    <div>
      <h1>Nuevo Producto</h1>

      <form className="checkout-form">
        <input type="text" placeholder="Nombre del producto" />
        <input type="text" placeholder="Marca" />
        <input type="number" placeholder="Precio" />
        <input type="text" placeholder="URL de imagen" />

        <button type="button">
          Crear Producto
        </button>
      </form>
    </div>
  );
}

export default CreateProduct;