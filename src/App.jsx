import { useEffect, useState } from "react";

import Header from "./Header";
import Login from "./Login";
import Cart from "./Cart";
import Shop, { initialProducts } from "./Shop";
import ProductDetails from "./ProductDetails";
import AdminPanel from "./AdminPanel";
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact";
import Footer from "./Footer";
const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [page, setPage] = useState("cart");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [products, setProducts] = useState(() =>
    readStorage("lumiere-products", initialProducts).map((product) => ({
      ...product,
      stock: Number(product.stock ?? 10),
    }))
  );
  const [cartItems, setCartItems] = useState(() => readStorage("lumiere-cart", []));
  const [orders, setOrders] = useState(() => readStorage("lumiere-orders", []));
  const [coupons, setCoupons] = useState(() => readStorage("lumiere-coupons", []));
  const [users, setUsers] = useState(() => readStorage("hani", []));

  useEffect(() => localStorage.setItem("lumiere-products", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("lumiere-cart", JSON.stringify(cartItems)), [cartItems]);
  useEffect(() => localStorage.setItem("lumiere-orders", JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem("lumiere-coupons", JSON.stringify(coupons)), [coupons]);
  useEffect(() => localStorage.setItem("hani", JSON.stringify(users)), [users]);

  useEffect(() => {
    setCartItems((currentItems) => currentItems
      .filter((item) => products.some((product) => product.id === item.id))
      .map((item) => {
        const latest = products.find((product) => product.id === item.id);
        return { ...latest, count: Math.min(Number(item.count || 1), Number(latest.stock ?? 10)) };
      })
      .filter((item) => item.count > 0)
    );
  }, [products]);

  function addToCart(product, quantity = 1) {
    const latestProduct = products.find((item) => item.id === product.id) || product;
    const amount = Math.max(1, Math.floor(Number(quantity) || 1));
    const stock = Number(latestProduct.stock ?? 10);
    if (stock <= 0) {
      alert("این محصول در حال حاضر ناموجود است.");
      return;
    }
    const existing = cartItems.find((item) => item.id === latestProduct.id);
    const nextCount = Number(existing?.count || 0) + amount;
    if (nextCount > stock) {
      alert(`فقط ${stock.toLocaleString("fa-IR")} عدد از این محصول موجود است.`);
      return;
    }
    setCartItems((current) => {
      const found = current.some((item) => item.id === latestProduct.id);
      return found
        ? current.map((item) => item.id === latestProduct.id ? { ...latestProduct, count: nextCount } : item)
        : [...current, { ...latestProduct, count: amount }];
    });
    alert(`${amount.toLocaleString("fa-IR")} عدد ${latestProduct.name} به سبد خرید اضافه شد.`);
  }

  function viewProductDetails(product) {
    const latest = products.find((item) => item.id === product.id);
    if (latest) {
      setSelectedProduct(latest);
      setPage("details");
    }
  }

  function checkout({ couponCode = "", couponDiscount = 0, total = 0 } = {}) {
    if (!cartItems.length) {
      alert("سبد خرید شما خالی است.");
      return;
    }

    const invalidItem = cartItems.find((item) => {
      const latest = products.find((product) => product.id === item.id);
      return !latest || Number(latest.stock ?? 10) < Number(item.count || 1);
    });
    if (invalidItem) {
      alert(`موجودی ${invalidItem.name} کافی نیست. سبد خرید را بررسی کنید.`);
      return;
    }

    const savedUser = readStorage("lumiere-current-user", null);
    const customerName = savedUser?.name || window.prompt("نام و نام خانوادگی گیرنده:");
    if (!customerName?.trim()) return;
    const phone = window.prompt("شماره تماس گیرنده:");
    if (!phone?.trim()) return;
    const address = window.prompt("آدرس کامل برای ارسال سفارش:");
    if (!address?.trim()) return;

    const items = cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      brand: item.brand,
      image: item.image,
      size: item.size,
      price: Number(item.price || 0),
      discount: Number(item.discount || 0),
      count: Number(item.count || 1),
    }));
    const subtotal = items.reduce((sum, item) => sum + item.price * item.count, 0);
    const productDiscount = items.reduce((sum, item) => sum + item.price * item.discount / 100 * item.count, 0);
    const order = {
      id: `LM-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customer: { name: customerName.trim(), email: savedUser?.email || "", phone: phone.trim(), address: address.trim() },
      items,
      subtotal,
      productDiscount,
      couponCode,
      couponDiscount: Number(couponDiscount || 0),
      total: Number(total || Math.max(0, subtotal - productDiscount - couponDiscount)),
      status: "pending",
      stockRestored: false,
    };

    setProducts((current) => current.map((product) => {
      const ordered = items.find((item) => item.id === product.id);
      return ordered ? { ...product, stock: Math.max(0, Number(product.stock ?? 10) - ordered.count) } : product;
    }));
    setOrders((current) => [order, ...current]);
    setCartItems([]);
    alert(`سفارش شما با شماره ${order.id} ثبت شد. (پرداخت در این نسخه شبیه‌سازی شده است.)`);
    setPage("shop");
  }

  function updateOrderStatus(orderId, nextStatus) {
    const order = orders.find((item) => item.id === orderId);
    if (!order) return;
    if (nextStatus === "cancelled" && order.status !== "cancelled" && !order.stockRestored) {
      setProducts((current) => current.map((product) => {
        const ordered = order.items.find((item) => item.id === product.id);
        return ordered ? { ...product, stock: Number(product.stock ?? 0) + ordered.count } : product;
      }));
    }
    setOrders((current) => current.map((item) => item.id === orderId
      ? { ...item, status: nextStatus, stockRestored: item.stockRestored || (nextStatus === "cancelled") }
      : item
    ));
  }

  const cartCount = cartItems.reduce((sum, item) => sum + Number(item.count || 1), 0);

  return (
    <>
      {page !== "admin" && (
        <Header
          onLogin={() => setPage("login")}
          onNavigate={setPage}
          cartCount={cartCount}
          products={products}
          onViewDetails={viewProductDetails}
        />
      )}

      {page === "login" && (
        <Login onLogin={(destination) => {
          setUsers(readStorage("hani", []));
          setPage(destination);
        }} />
      )}
      {page === "cart" && (
        <Cart
          products={cartItems}
          setProducts={setCartItems}
          coupons={coupons}
          onCheckout={checkout}
          onNavigate={setPage}
          onViewDetails={viewProductDetails}
        />
      )}
      {page === "shop" && <Shop products={products} onAddToCart={addToCart} onViewDetails={viewProductDetails} />}
      {page === "details" && <ProductDetails product={selectedProduct} onAddToCart={addToCart} onNavigate={setPage} />}
      {page === "admin" && (
        <AdminPanel
          products={products}
          setProducts={setProducts}
          orders={orders}
          setOrders={setOrders}
          onUpdateOrderStatus={updateOrderStatus}
          coupons={coupons}
          setCoupons={setCoupons}
          users={users}
          onLogout={() => setPage("login")}
        />
      )}
{page === "home" && (
  <Home
    products={products}
    addToCart={addToCart}
    showProductDetails={viewProductDetails}
    onNavigate={setPage}
  />
)} 
{page === "about" && <About />}
{page === "contact" && <Contact />}
<Footer/>
    </>
  );
}

export default App;
