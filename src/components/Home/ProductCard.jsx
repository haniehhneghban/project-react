
export default function ProductCard({
  product,
  addToCart,
  showProductDetails
}) {
  return (
    <article className="shop-product-card">

      <div className="shop-product-image">
        <button
          type="button"
          className="shop-product-open"
          onClick={() => showProductDetails(product)}
        >
          <img
            src={product.image}
            alt={product.title}
          />
        </button>
      </div>

      <div className="shop-product-info">

        <p className="shop-product-brand">
          {product.brand}
        </p>

        <h3
          onClick={() => showProductDetails(product)}
          style={{ cursor: "pointer" }}
        >
          {product.title}
        </h3>

        <p className="shop-product-description">
          {product.description}
        </p>

        <div className="shop-price">
          <strong>{product.price} تومان</strong>
        </div>

        <button
          type="button"
          className="shop-add-buttonn"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
        >
          <i className="fa-solid fa-cart-shopping"></i>
          افزودن به سبد خرید
        </button>

      </div>
    </article>
  );
}
