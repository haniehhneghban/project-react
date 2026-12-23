import { useState } from 'react';

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]/g, '');
}

// بررسی شباهت با حداکثر یک اشتباه تایپی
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
  setPage,
  cartCount,
  products = [],
  showProductDetails
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');

  const normalizedSearch = normalizeText(search);

  const searchResults = normalizedSearch
    ? products.filter((product) => {
        const name = normalizeText(product.title);
        const brand = normalizeText(product.brand);

        const searchableWords = [
          ...String(product.title || '').toLowerCase().split(/\s+/),
          ...String(product.brand || '').toLowerCase().split(/\s+/),
        ]
          .map(normalizeText)
          .filter(Boolean);

        return (
          name.includes(normalizedSearch) ||
          brand.includes(normalizedSearch) ||
          searchableWords.some((word) =>
            isCloseMatch(normalizedSearch, word)
          )
        );
      })
    : [];

  function handleSearchResult(product) {
    showProductDetails(product);
    setSearch('');
    setSearchOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">

        <a
          className="brand"
          onClick={() => setPage('home')}
        >
          LUMIÈRE
        </a>

        <nav className="site-nav">
          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('home')}
          >
            خانه
          </button>

          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('shop')}
          >
            فروشگاه
          </button>

          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('about')}
          >
            درباره ما
          </button>

          <button
            className="p-2 px-3 hedernav"
            onClick={() => setPage('contact')}
          >
            تماس با ما
          </button>
        </nav>

        <div className="d-flex align-items-center">

          <a
            href="#"
            className="px-4 cart-link"
            onClick={(e) => {
              e.preventDefault();
              setPage('cart');
            }}
          >
            <i className="fa-solid fa-bag-shopping"></i>
            <span className="cart-count">{cartCount}</span>
          </a>

          {/* دکمه جستجو */}
          <button
            type="button"
            className="header-icon-button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="جستجوی محصولات"
          >
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>

        </div>

        {/* کادر جستجو */}
        {searchOpen && (
          <div className="header-search-panel" dir="rtl">

            <div className="header-search-input">
              <i className="fa-solid fa-magnifying-glass"></i>

              <input
                type="search"
                placeholder="نام عطر یا برند را وارد کنید..."
                value={search}
                autoFocus
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {search.trim() && (
              <div className="header-search-results">

                {searchResults.length > 0 ? (
                  searchResults.map((product) => (
                    <button
                      type="button"
                      className="header-search-result"
                      key={`${product.brand}-${product.title}`}
                      onClick={() => handleSearchResult(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                      />

                      <span>
                        <strong>{product.title}</strong>
                        <small>{product.brand}</small>
                      </span>

                      <i className="fa-solid fa-angle-left"></i>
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