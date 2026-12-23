import { useEffect, useState } from "react";
import Footer from "./Footer";
import "./ProductDetails.css";

function ProductDetails({ product, onAddToCart, onNavigate }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  const stock = Number(product?.stock ?? 10);

  useEffect(() => {
    setQuantity(1);
    setSelectedImage("");
  }, [product?.id]);

  if (!product) {
    return (
      <div className="container py-5 text-center" dir="rtl">
        <h4>محصول موردنظر پیدا نشد.</h4>
        <button
          className="btn btn-dark mt-3"
          onClick={() => onNavigate("shop")}
        >
          بازگشت به فروشگاه
        </button>
      </div>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : [product.image];

  const mainImage = selectedImage || product.image;

  const discountedPrice = product.discount
    ? Math.round(
        (product.price * (100 - product.discount)) / 100
      )
    : product.price;

  const formatPrice = (price) =>
    Number(price).toLocaleString("fa-IR") + " تومان";

  function handleAddToCart() {
    onAddToCart(product, quantity);
  }

  return (
    <>
      <main className="product-details-page" dir="rtl">
        <div className="container py-4 py-lg-5">

          <div className="product-breadcrumb mb-4">
            <span onClick={() => onNavigate("shop")}>
              فروشگاه
            </span>
            <span className="mx-2">←</span>
            <strong>{product.name}</strong>
          </div>

          <div className="row g-4 align-items-stretch">

            <div className="col-12 col-lg-6">
              <div className="product-gallery h-100">

                <div className="product-main-image">
                  <img
                    src={mainImage}
                    alt={product.name}
                  />

                  {product.discount > 0 && (
                    <span className="details-discount">
                      {product.discount}٪ تخفیف
                    </span>
                  )}

                  <button
                    className="image-zoom-button"
                    type="button"
                    onClick={() => window.open(mainImage, "_blank")}
                    aria-label="نمایش تصویر بزرگ"
                  >
                    <i className="fa-solid fa-magnifying-glass" />
                  </button>
                </div>

                <div className="product-thumbnails">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={index}
                      className={`product-thumbnail ${
                        mainImage === image ? "active" : ""
                      }`}
                      onClick={() => setSelectedImage(image)}
                    >
                      <img src={image} alt={`${product.name} ${index + 1}`} />
                    </button>
                  ))}
                </div>

              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="product-details-info h-100">

                <span className="details-badge">
                  <i className="fa-solid fa-fire ms-1" />
                  پرفروش
                </span>

                <h1 className="details-title">
                  {product.name}
                </h1>

                <p className="details-subtitle">
                  {product.brand}
                </p>

                <div className="details-rating">
                  <span>★</span>
                  <strong>{product.rating || "۴.۸"}</strong>
                  <span className="rating-count">(۲۵ نظر)</span>
                </div>

                <hr />

                <div className="details-price-section">
                  <div>
                    {product.discount > 0 && (
                      <del>{formatPrice(product.price)}</del>
                    )}

                    <h3>{formatPrice(discountedPrice)}</h3>
                  </div>

                  {product.discount > 0 && (
                    <span className="details-discount-label">
                      {product.discount}٪ تخفیف
                    </span>
                  )}
                </div>

                <hr />

                <p className="details-description">
                  عطر {product.name} انتخابی خاص و جذاب برای کسانی است
                  که به رایحه‌های دلنشین و ماندگار علاقه دارند.
                  این عطر می‌تواند حس زیبایی و طراوت را در شما زنده کند.
                </p>

                <hr />

                <div className="details-properties">
                  <div>
                    <span>جنسیت:</span>
                    <strong>{product.gender}</strong>
                  </div>

                  <div>
                    <span>حجم:</span>
                    <strong>{product.size}</strong>
                  </div>

                  <div>
                    <span>رنگ:</span>
                    <strong>{product.color}</strong>
                  </div>
                </div>

                <hr />
                <div className="details-quantity">
                  <strong>تعداد:</strong>

                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((current) => Math.max(1, current - 1))
                      }
                    >
                      −
                    </button>

                    <span>{quantity.toLocaleString("fa-IR")}</span>

                    <button
                      type="button"
                      disabled={quantity >= stock || stock <= 0}
                      onClick={() =>
                        setQuantity((current) => Math.min(stock, current + 1))
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="details-actions">
                  <button
                    className="details-add-button"
                    onClick={handleAddToCart}
                    disabled={stock <= 0 || quantity > stock}
                  >
                    <i className="fa-solid fa-bag-shopping ms-2" />
                    افزودن به سبد خرید
                  </button>

                  <button
                    className="details-favorite-button"
                    type="button"
                    aria-label="علاقه‌مندی"
                  >
                    <i className="fa-regular fa-heart" />
                  </button>
                </div>

                <div className="details-services">
                  <div>
                    <i className="fa-solid fa-headset" />
                    <span>پشتیبانی ۲۴ ساعته</span>
                  </div>

                  <div>
                    <i className="fa-solid fa-truck-fast" />
                    <span>ارسال رایگان</span>
                  </div>

                  <div>
                    <i className="fa-solid fa-shield-halved" />
                    <span>پرداخت امن</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </main>
      <div dir="rtl">
              <Footer />

      </div>
    </>
  );
}

export default ProductDetails;