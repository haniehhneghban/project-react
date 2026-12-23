
import { useState } from "react";

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]/g, "");
}

// بررسی شباهت دو عبارت با حداکثر یک اشتباه تایپی
function isCloseMatch(query, text) {
  if (!query || !text) return false;

  if (text.includes(query) || query.includes(text)) {
    return true;
  }

  if (Math.abs(query.length - text.length) > 1) {
    return false;
  }

  let i = 0;
  let j = 0;
  let errors = 0;

  while (i < query.length && j < text.length) {
    if (query[i] === text[j]) {
      i++;
      j++;
    } else {
      errors++;

      if (errors > 1) return false;

      if (query.length > text.length) {
        i++;
      } else if (text.length > query.length) {
        j++;
      } else {
        i++;
        j++;
      }
    }
  }

  if (i < query.length || j < text.length) {
    errors++;
  }

  return errors <= 1;
}

function Header({
  onLogin,
  onNavigate,
  cartCount = 0,
  products = [],
  onViewDetails,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const normalizedSearch = normalizeText(search);

  const searchResults = normalizedSearch
    ? products.filter((product) => {
        const name = normalizeText(product.name);
        const brand = normalizeText(product.brand);

        const searchableWords = [
          ...String(product.name || "").toLowerCase().split(/\s+/),
          ...String(product.brand || "").toLowerCase().split(/\s+/),
        ].map(normalizeText).filter(Boolean);

        return (
          name.includes(normalizedSearch) ||
          brand.includes(normalizedSearch) ||
          searchableWords.some((word) =>
            isCloseMatch(normalizedSearch, word)
          )
        );
      })
    : [];

  function handleNavigate(page) {
    onNavigate(page);
    setMenuOpen(false);
  }

  function handleSearchResult(product) {
    onViewDetails?.(product);
    setSearch("");
    setSearchOpen(false);
    setMenuOpen(false);
  }

  return (
    <header className="site-header m-0" dir="rtl">
      <div className="container header-inner">

        <a
          href="/"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            handleNavigate("home");
          }}
        >
          LUMIÈRE
        </a>

        <nav className={`site-nav ${menuOpen ? "menu-open" : ""}`}>
          <button
            className="p-1 px-3 hedernav btn"
            onClick={() => handleNavigate("home")}
          >
            خانه
          </button>

          <button
            className="p-1 px-3 hedernav btn"
            onClick={() => handleNavigate("shop")}
          >
            فروشگاه
          </button>

          <button className="p-1 px-3 hedernav btn" onClick={()=> handleNavigate("about")}>
            درباره ما
          </button>

          <button className="p-1 px-3 hedernav btn" onClick={()=> handleNavigate("contact")}>
            تماس با ما
          </button>
        </nav>

        <div className="header-actions">

          <div className="cart-icon-wrapper">
            <i
              className="fa-solid fa-bag-shopping"
              onClick={() => handleNavigate("cart")}
            />

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount.toLocaleString("fa-IR")}
              </span>
            )}
          </div>

          <button
            type="button"
            className="header-icon-button"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
            aria-label="جستجوی محصول"
          >
            <i className="fa-solid fa-magnifying-glass" />
          </button>

          <i
            className="fa-solid fa-user px-3"
            onClick={onLogin}
            style={{ cursor: "pointer" }}
          />
        </div>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setSearchOpen(false);
          }}
          aria-label="باز و بسته کردن منو"
          aria-expanded={menuOpen}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>

        {searchOpen && (
          <div className="header-search-panel">

            <div className="header-search-input">
              <i className="fa-solid fa-magnifying-glass" />

              <input
                type="search"
                placeholder="نام عطر یا برند موردنظر را بنویسید..."
                value={search}
                autoFocus
                onChange={(event) => setSearch(event.target.value)}
              />

              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="پاک کردن جستجو"
              >
                {/* <i className="fa-solid fa-xmark" /> */}
              </button>
            </div>

            {search.trim() && (
              <div className="header-search-results">

                {searchResults.length > 0 ? (
                  searchResults.map((product) => (
                    <button
                      type="button"
                      className="header-search-result"
                      key={product.id}
                      onClick={() => handleSearchResult(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                      />

                      <span>
                        <strong>{product.name}</strong>
                        <small>
                          {product.brand} - {product.size}
                        </small>
                      </span>

                      <i className="fa-solid fa-angle-left" />
                    </button>
                  ))
                ) : (
                  <p className="header-search-empty">
                    محصولی با این نام پیدا نشد.
                  </p>
                )}

              </div>
            )}

          </div>
        )}

      </div>
    </header>
  );
}

export default Header;
