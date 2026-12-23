
import { useState } from "react";
import Footer from "./Footer";
import "./index.css";

function Cart({
  products = [],
  setProducts,
  onNavigate,
  onViewDetails,
  coupons = [],
  onCheckout,
}) {
  const [discount, setDiscount] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(false);
  const [activeCoupon, setActiveCoupon] = useState(null);

  function openProductDetails(product) {
    onViewDetails?.(product);
  }

  function deleteProduct(id) {
    setProducts((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  function increase(id) {
    setProducts((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, count: (item.count || 1) + 1 }
          : item
      )
    );
  }

  function decrease(id) {
    setProducts((current) =>
      current.map((item) =>
        item.id === id && (item.count || 1) > 1
          ? { ...item, count: (item.count || 1) - 1 }
          : item
      )
    );
  }

  function formatPrice(price) {
    return (
      Math.round(Number(price) || 0).toLocaleString("fa-IR") +
      " تومان"
    );
  }

  const subtotal = products.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * (item.count || 1),
    0
  );

  const productDiscount = products.reduce(
    (sum, item) =>
      sum +
      (Number(item.price || 0) *
        Number(item.discount || 0) *
        (item.count || 1)) /
        100,
    0
  );

  const afterProductDiscount = subtotal - productDiscount;

  const couponDiscount = appliedDiscount && activeCoupon
    ? Math.min(afterProductDiscount, afterProductDiscount * Number(activeCoupon.discount || 0) / 100)
    : 0;

  const totalDiscount = productDiscount + couponDiscount;
  const total = afterProductDiscount - couponDiscount;

  const totalCount = products.reduce(
    (sum, item) => sum + (item.count || 1),
    0
  );

  function applyDiscount() {
    const code = discount.trim().toUpperCase();
    const coupon = coupons.find((item) =>
      String(item.code || "").toUpperCase() === code && item.active !== false
    );
    if (!coupon) {
      setAppliedDiscount(false);
      setActiveCoupon(null);
      alert("کد تخفیف معتبر یا فعال نیست.");
      return;
    }
    if (coupon.expiresAt && new Date(`${coupon.expiresAt}T23:59:59`) < new Date()) {
      setAppliedDiscount(false);
      setActiveCoupon(null);
      alert("مهلت استفاده از این کد تخفیف به پایان رسیده است.");
      return;
    }
    if (afterProductDiscount < Number(coupon.minPurchase || 0)) {
      setAppliedDiscount(false);
      setActiveCoupon(null);
      alert(`حداقل مبلغ خرید برای این کد ${formatPrice(coupon.minPurchase)} است.`);
      return;
    }
    setActiveCoupon(coupon);
    setAppliedDiscount(true);
    alert(`کد تخفیف ${coupon.discount}٪ با موفقیت اعمال شد!`);
  }

  return (
    <div className="cart-page pt-0 pb-0" dir="rtl">
      <div className="container pt-4">

        <div className="cart-banner p-0 mb-4">
          <div dir="ltr" className="imag1 p-5">
            <h1 className="p-2">سبد خرید شما</h1>
            <p className="p-2">
              محصولات خود را قبل از پرداخت بررسی کنید.
            </p>
            <span className="p-2">خانه ← سبد خرید</span>
            <br />

            <button
              type="button"
              className="btn offer-btnn mt-4"
              onClick={() => onNavigate("shop")}
            >
              ← بازگشت به فروشگاه
            </button>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>محصولات سبد خرید ({totalCount})</h4>

          <button
            type="button"
            className="continue-shopping btn"
            onClick={() => onNavigate("shop")}
          >
            ادامه خرید ←
          </button>
        </div>

        <div className="row g-4">

          <div className="col-lg-8">

            {products.length === 0 ? (
              <div className="empty-cart">
                <h4>سبد خرید شما خالی است!</h4>

                <button
                  type="button"
                  className="btn"
                  onClick={() => onNavigate("shop")}
                >
                  بازگشت به فروشگاه
                </button>
              </div>
            ) : (
              products.map((item) => {
                const count = item.count || 1;
                const itemDiscount = Number(item.discount || 0);

                const discountedPrice =
                  Number(item.price) * (1 - itemDiscount / 100);

                return (
                  <div className="cart-product mb-3" key={item.id}>
                    <div className="row align-items-center">

                      <div className="col-4 col-md-3">
                        <button
                          type="button"
                          className="cart-product-open"
                          onClick={() => openProductDetails(item)}
                          aria-label={`مشاهده جزئیات ${item.name}`}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="product-image"
                          />
                        </button>
                      </div>

                      <div className="col-8 col-md-4">

                        <button
                          type="button"
                          className="cart-product-name"
                          onClick={() => openProductDetails(item)}
                        >
                          {item.name}
                        </button>

                        <p>اندازه: {item.size || "ثبت نشده"}</p>
                        <p>رنگ: {item.color || "ثبت نشده"}</p>

                        {itemDiscount > 0 ? (
                          <>
                            <p className="text-decoration-line-through text-muted mb-1">
                              {formatPrice(item.price)}
                            </p>

                            <h6 className="text-success">
                              {formatPrice(discountedPrice)}
                            </h6>

                            <span className="badge bg-danger">
                              {itemDiscount}٪ تخفیف
                            </span>
                          </>
                        ) : (
                          <h6>{formatPrice(item.price)}</h6>
                        )}
                      </div>

                      <div className="col-7 col-md-3 mt-3 mt-md-0">
                        <div className="quantity">

                          <button
                            type="button"
                            onClick={() => decrease(item.id)}
                            aria-label="کاهش تعداد"
                          >
                            -
                          </button>

                          <span>{count}</span>

                          <button
                            type="button"
                            onClick={() => increase(item.id)}
                            disabled={count >= Number(item.stock ?? 10)}
                            aria-label="افزایش تعداد"
                          >
                            +
                          </button>

                        </div>
                      </div>

                      <div className="col-5 col-md-2 text-center">
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => deleteProduct(item.id)}
                          aria-label={`حذف ${item.name}`}
                        >
                          <i className="fa-solid fa-trash" />
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })
            )}

            <div className="promo-box mt-4">
              <h5>🎁 کد تخفیف دارید؟</h5>
              <p>کد تخفیف خود را وارد کنید.</p>

              <div className="d-flex gap-2">
                <input
                  type="text"
                  className="promo-input"
                  placeholder="کد تخفیف..."
                  value={discount}
                  onChange={(event) => {
                    setDiscount(event.target.value);
                    setAppliedDiscount(false);
                    setActiveCoupon(null);
                  }}
                />

                <button
                  type="button"
                  className="apply-btn"
                  onClick={applyDiscount}
                >
                  اعمال
                </button>
              </div>

              {appliedDiscount && (
                <p className="text-success mt-2">
                  کد تخفیف با موفقیت اعمال شد!
                </p>
              )}
            </div>

          </div>

          {/* خلاصه سفارش */}
          <div className="col-lg-4">
            <div className="order-summary">

              <h4>خلاصه سفارش</h4>
              <hr />

              <div className="d-flex justify-content-between mb-3">
                <span>جمع جزء:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>تخفیف محصولات:</span>
                <span className="text-success">
                  {formatPrice(productDiscount)}
                </span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>کد تخفیف:</span>
                <span className="text-success">
                  {formatPrice(couponDiscount)}
                </span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>هزینه ارسال:</span>
                <span className="text-success">رایگان</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>مجموع تخفیف:</span>
                <span className="text-success">
                  {formatPrice(totalDiscount)}
                </span>
              </div>

              <hr />

              <div className="d-flex justify-content-between total-price">
                <h5>مبلغ نهایی:</h5>
                <h5>{formatPrice(total)}</h5>
              </div>

              <button
                type="button"
                className="checkout-btn"
                disabled={products.length === 0}
                onClick={() => onCheckout?.({
                  couponCode: appliedDiscount ? activeCoupon?.code || "" : "",
                  couponDiscount,
                  total,
                })}
              >
                پرداخت و تکمیل خرید ←
              </button>

              <div className="service-info mt-4">
                <span>🛡️ پرداخت امن</span>
                <span>🚚 ارسال رایگان</span>
                <span>🎧 پشتیبانی ۲۴ ساعته</span>
              </div>

            </div>
          </div>

        </div>

        {/* پیشنهاد ویژه */}
        <div dir="ltr" className="special-offer my-5">
          <div className="imag2">
            <h2>پیشنهاد ویژه</h2>
            <h4>۲۰٪ تخفیف برای اولین سفارش شما</h4>

            <button
              type="button"
              className="offer-btn btn"
              onClick={() => onNavigate("shop")}
            >
              همین حالا خرید کنید ←
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Cart;
