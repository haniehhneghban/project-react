import { useMemo, useState } from "react";
import "./Shop.css";
import Footer from "./Footer";

export const initialProducts = [  { id: 1, name: "Miss Dior", brand: "Dior", gender: "زنانه", size: "50ml", color: "صورتی", price: 2990000, rating: 4.8, image: "/img/p1.jpeg", discount: 20, isNew: true },
  { id: 2, name: "Chanel No.5", brand: "Chanel", gender: "زنانه", size: "100ml", color: "طلایی", price: 2990000, rating: 4.7, image: "/img/p2.jpeg", discount: 10 },
  { id: 3, name: "Versace Bright Crystal", brand: "Versace", gender: "زنانه", size: "90ml", color: "صورتی", price: 2190000, rating: 4.6, image: "/img/p3.jpeg", discount: 0 },
  { id: 4, name: "Dior Sauvage", brand: "Dior", gender: "مردانه", size: "100ml", color: "آبی", price: 2990000, rating: 4.7, image: "/img/p4.jpeg", discount: 0 },
  { id: 5, name: "Chanel Chance", brand: "Chanel", gender: "زنانه", size: "100ml", color: "صورتی", price: 2590000, rating: 4.6, image: "/img/p5.jpeg", discount: 0 },
  { id: 6, name: "YSL Libre", brand: "Others", gender: "زنانه", size: "90ml", color: "طلایی", price: 2590000, rating: 4.8, image: "/img/p6.jpeg", discount: 0 },
  { id: 7, name: "Acqua di Giò", brand: "Others", gender: "مردانه", size: "100ml", color: "شفاف", price: 2490000, rating: 4.7, image: "/img/p7.jpeg", discount: 10 },
  { id: 8, name: "La Vie Est Belle", brand: "Lancome", gender: "زنانه", size: "75ml", color: "صورتی", price: 2990000, rating: 4.8, image: "/img/p8.jpeg", discount: 0 },
  { id: 9, name: "Miss Dior", brand: "Dior", gender: "زنانه", size: "100ml", color: "صورتی", price: 2990000, rating: 4.8, image: "/img/p9.jpeg", discount: 20, isNew: true },
  { id: 10, name: "Chanel No.5", brand: "Chanel", gender: "زنانه", size: "50ml", color: "طلایی", price: 2990000, rating: 4.7, image: "/img/p10.jpeg", discount: 0 },
  { id: 11, name: "Versace Bright Crystal", brand: "Versace", gender: "زنانه", size: "90ml", color: "صورتی", price: 2190000, rating: 4.6, image: "/img/p11.jpeg", discount: 0 },
  { id: 12, name: "Dior Sauvage", brand: "Dior", gender: "مردانه", size: "60ml", color: "آبی", price: 2990000, rating: 4.7, image: "/img/p12.jpeg", discount: 20 },
  { id: 13, name: "Chanel Chance", brand: "Chanel", gender: "زنانه", size: "100ml", color: "صورتی", price: 2590000, rating: 4.6, image: "/img/p13.jpeg", discount: 0 },
  { id: 14, name: "YSL Libre", brand: "Others", gender: "زنانه", size: "90ml", color: "طلایی", price: 2590000, rating: 4.8, image: "/img/p1.jpeg", discount: 20 },
  { id: 15, name: "Acqua di Giò", brand: "Others", gender: "مردانه", size: "100ml", color: "شفاف", price: 2490000, rating: 4.7, image: "/img/p2.jpeg", discount: 10},
  { id: 16, name: "La Vie Est Belle", brand: "Lancome", gender: "زنانه", size: "75ml", color: "صورتی", price: 2990000, rating: 4.8, image: "/img/p8.jpeg", discount: 0 },
];

const formatPrice = (price) =>
  `${Number(price).toLocaleString("fa-IR")} تومان`;

function Shop({ products = initialProducts, onAddToCart, onViewDetails }) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("همه");
  const [brands, setBrands] = useState([]);
  const [priceRange, setPriceRange] = useState("همه");
  const [sort, setSort] = useState("popular");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lumiere-favorites") || "[]");
    } catch {
      return [];
    }
  });

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  function toggleFavorite(id) {
    setFavorites((old) => {
      const updated = old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id];

      localStorage.setItem("lumiere-favorites", JSON.stringify(updated));
      return updated;
    });
  }

  function addToCart(product) {
    if (onAddToCart) {
      onAddToCart(product);
    }
  }

  const filteredProducts = useMemo(() => {
    let result = [...products].filter((product) => {
      const matchesSearch = `${product.name} ${product.brand}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesGender =
        gender === "همه" || product.gender === gender;

      const matchesBrand =
        brands.length === 0 || brands.includes(product.brand);

      const price = Number(product.price);
      const matchesPrice =
        priceRange === "همه" ||
        (priceRange === "under1" && price <= 1000000) ||
        (priceRange === "1to2" && price > 1000000 && price <= 2000000) ||
        (priceRange === "2to3" && price > 2000000 && price <= 3000000) ||
        (priceRange === "over3" && price > 3000000);

      return matchesSearch && matchesGender && matchesBrand && matchesPrice;
    });

    if (sort === "cheap") result.sort((a, b) => a.price - b.price);
    if (sort === "expensive") result.sort((a, b) => b.price - a.price);
    if (sort === "newest") {
      result.sort(
        (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew))
      );
    }
    if (sort === "popular") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [products, search, gender, brands, priceRange, sort]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const visibleProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  function toggleBrand(brand) {
    setBrands((old) =>
      old.includes(brand)
        ? old.filter((item) => item !== brand)
        : [...old, brand]
    );
    setPage(1);
  }

  function handleNewsletter(event) {
    event.preventDefault();

    if (!newsletterEmail.trim()) {
      setNewsletterMessage("لطفاً ایمیل خود را وارد کنید.");
      return;
    }

    try {
      const list = JSON.parse(
        localStorage.getItem("lumiere-newsletter") || "[]"
      );

      if (!list.includes(newsletterEmail.trim())) {
        localStorage.setItem(
          "lumiere-newsletter",
          JSON.stringify([...list, newsletterEmail.trim()])
        );
      }

      setNewsletterMessage("عضویت شما با موفقیت ثبت شد.");
      setNewsletterEmail("");
    } catch {
      setNewsletterMessage("ثبت ایمیل انجام نشد. دوباره تلاش کنید.");
    }
  }

  function resetFilters() {
    setSearch("");
    setGender("همه");
    setBrands([]);
    setPriceRange("همه");
    setSort("popular");
    setPage(1);
  }

  return (
    <>
      <main className="lumiere-shop" dir="rtl">
        <section className="shop-hero" dir="ltr">
          <div className="shop-hero-copy">
            <h1>فروشگاه عطر لومیر</h1>
            <p>انتخابی خاص برای لحظات خاص شما</p>
          </div>
          <div className="shop-hero-bottle" aria-hidden="true" />
        </section>

        <div className="shop-breadcrumb">
          <span>⌂</span>
          <span>خانه</span>
          <b>›</b>
          <strong>فروشگاه</strong>
        </div>

        <div className="shop-toolbar">
          <label className="shop-search">
            <i className="fa-solid fa-magnifying-glass" />
            <input
              type="search"
              placeholder="جستجوی عطر..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </label>

          <div className="shop-view-toggle" aria-label="حالت نمایش">
            <button
              type="button"
              className={view === "grid" ? "selected" : ""}
              onClick={() => setView("grid")}
              aria-label="نمایش شبکه‌ای"
            >
              <i className="fa-solid fa-grip" />
            </button>
            <button
              type="button"
              className={view === "list" ? "selected" : ""}
              onClick={() => setView("list")}
              aria-label="نمایش فهرستی"
            >
              <i className="fa-solid fa-list" />
            </button>
          </div>

          <label className="shop-sort">
            <span>مرتب‌سازی بر اساس:</span>
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
            >
              <option value="popular">محبوبیت</option>
              <option value="cheap">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
              <option value="newest">جدیدترین</option>
            </select>
          </label>
        </div>

        <div className="shop-layout">
          <aside className="shop-sidebar">
            <section className="shop-filter-box">
              <h3>✿　دسته‌بندی‌ها</h3>
              {["زنانه", "مردانه", "یونیسکس", "همه"].map((item) => (
                <label className="shop-filter-option" key={item}>
                  <input
                    type="radio"
                    name="gender"
                    checked={gender === item}
                    onChange={() => {
                      setGender(item);
                      setPage(1);
                    }}
                  />
                  <span>{item === "همه" ? "همه محصولات" : item}</span>
                </label>
              ))}
            </section>

            <section className="shop-filter-box">
              <h3>♢　برندها</h3>
              {["Dior", "Chanel", "Versace", "Lancome", "Others"].map(
                (brand) => (
                  <label className="shop-filter-option" key={brand}>
                    <input
                      type="checkbox"
                      checked={brands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                    />
                    <span>
                      {brand === "Others" ? "سایر برندها" : brand}
                    </span>
                  </label>
                )
              )}
            </section>

            <section className="shop-filter-box">
              <h3>▤　محدوده قیمت</h3>
              {[
                ["under1", "تا ۱ میلیون"],
                ["1to2", "۱ تا ۲ میلیون"],
                ["2to3", "۲ تا ۳ میلیون"],
                ["over3", "بالای ۳ میلیون"],
                ["همه", "همه قیمت‌ها"],
              ].map(([value, label]) => (
                <label className="shop-filter-option" key={value}>
                  <input
                    type="radio"
                    name="price"
                    checked={priceRange === value}
                    onChange={() => {
                      setPriceRange(value);
                      setPage(1);
                    }}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </section>

            <div className="shop-side-promo">
              <div>
                <strong>تخفیف ویژه</strong>
                <span>تا ۳۰٪ تخفیف</span>
                <small>روی عطرهای منتخب</small>
              </div>
            </div>

            <button
              type="button"
              className="shop-reset"
              onClick={resetFilters}
            >
              پاک کردن فیلترها
            </button>
          </aside>

          <section
            className={`shop-products ${view === "list" ? "list-view" : ""}`}
          >
            {visibleProducts.length > 0 ? (
              visibleProducts.map((product) => {
                const isFavorite = favorites.includes(product.id);
                const discountedPrice = product.discount
                  ? Math.round(
                      (product.price * (100 - product.discount)) / 100
                    )
                  : product.price;

                return (
                  <article className="shop-product-card" key={product.id}>
                    <div className="shop-product-image">
<button
  type="button"
  className="shop-product-open"
  onClick={() => onViewDetails?.(product)}
>
  <img src={product.image} alt={product.name} />
</button>
                      {product.discount > 0 && (
                        <span className="shop-discount-badge">
                          {product.discount}٪ تخفیف
                        </span>
                      )}

                      <button
                        type="button"
                        className={`shop-favorite ${
                          isFavorite ? "active" : ""
                        }`}
                        onClick={() => toggleFavorite(product.id)}
                        aria-label="افزودن به علاقه‌مندی‌ها"
                      >
                        <i
                          className={
                            isFavorite
                              ? "fa-solid fa-heart"
                              : "fa-regular fa-heart"
                          }
                        />
                      </button>
                    </div>

                    <div className="shop-product-info">
<h3
    onClick={() => onViewDetails?.(product)}
    style={{ cursor: "pointer" }}
  >
    {product.name}
  </h3>                      <div className="shop-rating">
                        <span>★</span> {product.rating}
                      </div>
                      <div className="shop-price">
                        {product.discount > 0 && (
                          <del>{formatPrice(product.price)}</del>
                        )}
                        <strong>{formatPrice(discountedPrice)}</strong>
                      </div>
                      <button
                        type="button"
                        className="shop-add-button"
                        onClick={() => addToCart(product)}
                        disabled={Number(product.stock ?? 10) <= 0}
                      >
                        <i className="fa-solid fa-cart-shopping" /> افزودن به
                        سبد خرید
                      </button>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="shop-empty">
                <i className="fa-solid fa-magnifying-glass" />
                <h3>محصولی پیدا نشد</h3>
                <p>عبارت جست‌وجو یا فیلترها را تغییر بده.</p>
              </div>
            )}
          </section>
        </div>

        {filteredProducts.length > pageSize && (
          <nav className="shop-pagination" aria-label="صفحه‌بندی">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <button
                  type="button"
                  key={number}
                  className={page === number ? "current" : ""}
                  onClick={() => setPage(number)}
                >
                  {number.toLocaleString("fa-IR")}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              ›
            </button>
          </nav>
        )}

        <form className="shop-newsletter" onSubmit={handleNewsletter}>
          <div className="shop-newsletter-title">
            <i className="fa-regular fa-envelope" />
            <div>
              <strong>عضویت در خبرنامه</strong>
              <span>
                برای اطلاع از تخفیف‌ها و جدیدترین محصولات، ایمیل خود را وارد
                کنید.
              </span>
            </div>
          </div>

          <div className="shop-newsletter-input">
            <input
              type="email"
              placeholder="آدرس ایمیل شما..."
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
            />
            <button type="submit">عضویت</button>
          </div>

          {newsletterMessage && (
            <p className="shop-newsletter-message">{newsletterMessage}</p>
          )}
        </form>
      </main>
    </>
  );
}

export default Shop;
