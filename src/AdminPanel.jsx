
import { useMemo, useState } from "react";
import "./AdminPanel.css";

const menuItems = [
  { id: "dashboard", title: "داشبورد", icon: "fa-solid fa-house" },
  { id: "products", title: "مدیریت محصولات", icon: "fa-solid fa-box" },
  { id: "orders", title: "مدیریت سفارش‌ها", icon: "fa-solid fa-bag-shopping" },
  { id: "users", title: "مدیریت کاربران", icon: "fa-solid fa-users" },
  { id: "categories", title: "دسته‌بندی‌ها", icon: "fa-solid fa-layer-group" },
  { id: "discounts", title: "مدیریت تخفیف‌ها", icon: "fa-solid fa-tags" },
  { id: "reports", title: "گزارش فروش", icon: "fa-solid fa-chart-column" },
  { id: "inventory", title: "مدیریت موجودی", icon: "fa-solid fa-warehouse" },
  { id: "settings", title: "تنظیمات سایت", icon: "fa-solid fa-gear" },
];

const emptyProduct = {
  name: "",
  brand: "",
  gender: "زنانه",
  size: "",
  color: "",
  price: "",
  rating: "4.5",
  image: "",
  discount: "0",
  stock: "10",
};

function AdminPanel({ products, setProducts, orders = [], setOrders, onUpdateOrderStatus, coupons = [], setCoupons, users: usersProp, onLogout }) {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [users] = useState(() => {
    if (Array.isArray(usersProp)) return usersProp;
    try { return JSON.parse(localStorage.getItem("hani") || "[]"); }
    catch { return []; }
  });
  const [couponForm, setCouponForm] = useState({ code: "", discount: "10", minPurchase: "0", expiresAt: "" });

  function addCoupon(event) {
    event.preventDefault();
    const code = couponForm.code.trim().toUpperCase();
    const percentage = Number(couponForm.discount);
    if (!code || !Number.isFinite(percentage) || percentage <= 0 || percentage > 100) {
      alert("کد تخفیف و درصد معتبر (۱ تا ۱۰۰) وارد کنید.");
      return;
    }
    if (coupons.some((item) => String(item.code).toUpperCase() === code)) {
      alert("این کد تخفیف قبلاً ثبت شده است.");
      return;
    }
    setCoupons?.((current) => [...current, {
      id: Date.now(), code, discount: percentage,
      minPurchase: Math.max(0, Number(couponForm.minPurchase) || 0),
      expiresAt: couponForm.expiresAt || "", active: true,
    }]);
    setCouponForm({ code: "", discount: "10", minPurchase: "0", expiresAt: "" });
    alert("کد تخفیف اضافه شد.");
  }

  function toggleCoupon(id) {
    setCoupons?.((current) => current.map((coupon) => coupon.id === id ? { ...coupon, active: coupon.active === false } : coupon));
  }

  function deleteCoupon(id) {
    if (!window.confirm("این کد تخفیف حذف شود؟")) return;
    setCoupons?.((current) => current.filter((coupon) => coupon.id !== id));
  }

  const completedOrders = orders.filter((order) => order.status === "delivered");
  const totalSales = completedOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      `${product.name} ${product.brand}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );
  }, [products, search]);

  const totalValue = products.reduce(
    (sum, product) =>
      sum + Number(product.price || 0) * Number(product.stock ?? 10),
    0
  );

  function changeSection(section) {
    setActiveSection(section);
    setShowForm(false);
    setSearch("");
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function startAddProduct() {
    setEditingId(null);
    setForm(emptyProduct);
    setShowForm(true);
  }

  function startEditProduct(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      brand: product.brand || "",
      gender: product.gender || "زنانه",
      size: product.size || "",
      color: product.color || "",
      price: String(product.price ?? ""),
      rating: String(product.rating ?? "4.5"),
      image: product.image || "",
      discount: String(product.discount ?? 0),
      stock: String(product.stock ?? 10),
    });
    setShowForm(true);
  }

  function saveProduct(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.brand.trim() ||
      !form.price ||
      Number(form.price) <= 0
    ) {
      alert("لطفاً نام، برند و قیمت معتبر محصول را وارد کنید.");
      return;
    }

    const productData = {
      ...form,
      name: form.name.trim(),
      brand: form.brand.trim(),
      price: Number(form.price),
      rating: Number(form.rating) || 0,
      discount: Math.min(100, Math.max(0, Number(form.discount) || 0)),
      stock: Math.max(0, Number(form.stock) || 0),
    };

    if (editingId !== null) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingId
            ? { ...product, ...productData }
            : product
        )
      );
      alert("اطلاعات محصول ویرایش شد.");
    } else {
      setProducts((current) => [
        ...current,
        { ...productData, id: Date.now() },
      ]);
      alert("محصول جدید اضافه شد.");
    }

    setForm(emptyProduct);
    setEditingId(null);
    setShowForm(false);
  }

  function deleteProduct(id) {
    const confirmed = window.confirm(
      "از حذف این محصول مطمئن هستید؟"
    );

    if (!confirmed) return;

    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );
  }

  function updateStock(id, value) {
    setProducts((current) =>
      current.map((product) =>
        product.id === id
          ? { ...product, stock: Math.max(0, Number(value) || 0) }
          : product
      )
    );
  }

  function formatPrice(price) {
    return `${Number(price || 0).toLocaleString("fa-IR")} تومان`;
  }

  const activeTitle =
    menuItems.find((item) => item.id === activeSection)?.title ||
    "داشبورد";

  return (
    <div className="admin-layout" dir="rtl">

      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>لومیر <span>✿</span></h2>
          <small>مدیریت فروشگاه عطر</small>
        </div>

        <nav className="admin-menu">
          {menuItems.map((item) => (
            <button
              type="button"
              key={item.id}
              className={
                activeSection === item.id ? "active" : ""
              }
              onClick={() => changeSection(item.id)}
            >
              <i className={item.icon} />
              <span>{item.title}</span>
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="admin-logout"
          onClick={onLogout}
        >
          <i className="fa-solid fa-right-from-bracket" />
          خروج از پنل
        </button>
      </aside>

      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <span className="admin-online-dot" />
            مدیر سایت
            <small> آنلاین</small>
          </div>

          <div className="admin-top-actions">
            <span>پنل مدیریت LUMIÈRE</span>
            <span className="admin-avatar">
              <i className="fa-solid fa-user" />
            </span>
          </div>
        </header>

        <div className="admin-content">

          <div className="admin-page-heading">
            <div>
              <h1>{activeTitle}</h1>
              <p>به پنل مدیریت فروشگاه عطر لومیر خوش آمدید.</p>
            </div>
            <span className="admin-flower">✿</span>
          </div>

          {activeSection === "dashboard" && (
            <>
              <div className="admin-stats">
                <div className="admin-stat-card">
                  <span><i className="fa-solid fa-box" /></span>
                  <div>
                    <strong>{products.length.toLocaleString("fa-IR")}</strong>
                    <small>محصولات فروشگاه</small>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <span><i className="fa-solid fa-users" /></span>
                  <div>
                    <strong>{users.length.toLocaleString("fa-IR")}</strong>
                    <small>کاربران ثبت‌نام‌شده</small>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <span><i className="fa-solid fa-warehouse" /></span>
                  <div>
                    <strong>
                      {products.reduce(
                        (sum, product) =>
                          sum + Number(product.stock ?? 10),
                        0
                      ).toLocaleString("fa-IR")}
                    </strong>
                    <small>موجودی کل محصولات</small>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <span><i className="fa-solid fa-coins" /></span>
                  <div>
                    <strong className="admin-stat-price">
                      {formatPrice(totalValue)}
                    </strong>
                    <small>ارزش تقریبی موجودی</small>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <span><i className="fa-solid fa-bag-shopping" /></span>
                  <div>
                    <strong>{orders.length.toLocaleString("fa-IR")}</strong>
                    <small>کل سفارش‌ها</small>
                  </div>
                </div>
              </div>

              <section className="admin-panel-card">
                <div className="admin-card-heading">
                  <h3>آخرین محصولات فروشگاه</h3>
                  <button
                    type="button"
                    onClick={() => changeSection("products")}
                  >
                    مشاهده همه محصولات
                    <i className="fa-solid fa-arrow-left" />
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="table admin-table">
                    <thead>
                      <tr>
                        <th>محصول</th>
                        <th>برند</th>
                        <th>قیمت</th>
                        <th>موجودی</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.slice(0, 5).map((product) => (
                        <tr key={product.id}>
                          <td>{product.name}</td>
                          <td>{product.brand}</td>
                          <td>{formatPrice(product.price)}</td>
                          <td>{Number(product.stock ?? 10).toLocaleString("fa-IR")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {activeSection === "products" && (
            <section className="admin-panel-card">

              <div className="admin-card-heading">
                <h3>فهرست محصولات</h3>
                <button
                  type="button"
                  className="admin-add-button"
                  onClick={startAddProduct}
                >
                  <i className="fa-solid fa-plus" />
                  افزودن محصول
                </button>
              </div>

              <input
                className="form-control admin-search"
                placeholder="جستجوی نام یا برند محصول..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {showForm && (
                <form className="admin-product-form" onSubmit={saveProduct}>
                  <h4>
                    {editingId !== null ? "ویرایش محصول" : "افزودن محصول جدید"}
                  </h4>

                  <div className="admin-form-grid">
                    <label>
                      نام محصول
                      <input
                        className="form-control"
                        name="name"
                        value={form.name}
                        onChange={updateField}
                        required
                      />
                    </label>

                    <label>
                      برند
                      <input
                        className="form-control"
                        name="brand"
                        value={form.brand}
                        onChange={updateField}
                        required
                      />
                    </label>

                    <label>
                      جنسیت
                      <select
                        className="form-select"
                        name="gender"
                        value={form.gender}
                        onChange={updateField}
                      >
                        <option>زنانه</option>
                        <option>مردانه</option>
                        <option>یونیسکس</option>
                      </select>
                    </label>

                    <label>
                      حجم
                      <input
                        className="form-control"
                        name="size"
                        value={form.size}
                        onChange={updateField}
                        placeholder="مثلاً 50ml"
                      />
                    </label>

                    <label>
                      رنگ
                      <input
                        className="form-control"
                        name="color"
                        value={form.color}
                        onChange={updateField}
                      />
                    </label>

                    <label>
                      قیمت به تومان
                      <input
                        className="form-control"
                        type="number"
                        min="1"
                        name="price"
                        value={form.price}
                        onChange={updateField}
                        required
                      />
                    </label>

                    <label>
                      درصد تخفیف
                      <input
                        className="form-control"
                        type="number"
                        min="0"
                        max="100"
                        name="discount"
                        value={form.discount}
                        onChange={updateField}
                      />
                    </label>

                    <label>
                      امتیاز
                      <input
                        className="form-control"
                        type="number"
                        min="0"
                        max="5"
                        step="0.1"
                        name="rating"
                        value={form.rating}
                        onChange={updateField}
                      />
                    </label>

                    <label>
                      موجودی
                      <input
                        className="form-control"
                        type="number"
                        min="0"
                        name="stock"
                        value={form.stock}
                        onChange={updateField}
                      />
                    </label>

                    <label className="admin-full-field">
                      آدرس تصویر محصول
                      <input
                        className="form-control"
                        name="image"
                        value={form.image}
                        onChange={updateField}
                        placeholder="/img/p1.jpeg"
                      />
                    </label>
                  </div>

                  <div className="admin-form-actions">
                    <button className="admin-add-button" type="submit">
                      ذخیره محصول
                    </button>
                    <button
                      className="admin-cancel-button"
                      type="button"
                      onClick={() => setShowForm(false)}
                    >
                      انصراف
                    </button>
                  </div>
                </form>
              )}

              <div className="table-responsive">
                <table className="table admin-table">
                  <thead>
                    <tr>
                      <th>تصویر</th>
                      <th>نام محصول</th>
                      <th>برند</th>
                      <th>قیمت</th>
                      <th>موجودی</th>
                      <th>عملیات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <img
                            className="admin-product-thumb"
                            src={product.image}
                            alt={product.name}
                          />
                        </td>
                        <td>{product.name}</td>
                        <td>{product.brand}</td>
                        <td>{formatPrice(product.price)}</td>
                        <td>{Number(product.stock ?? 10).toLocaleString("fa-IR")}</td>
                        <td>
                          <div className="admin-row-actions">
                            <button
                              type="button"
                              title="ویرایش"
                              onClick={() => startEditProduct(product)}
                            >
                              <i className="fa-solid fa-pen" />
                            </button>
                            <button
                              type="button"
                              title="حذف"
                              onClick={() => deleteProduct(product.id)}
                            >
                              <i className="fa-solid fa-trash" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredProducts.length === 0 && (
                  <p className="admin-empty">محصولی پیدا نشد.</p>
                )}
              </div>
            </section>
          )}

          {activeSection === "inventory" && (
            <section className="admin-panel-card">
              <div className="admin-card-heading">
                <h3>مدیریت موجودی محصولات</h3>
              </div>
              <div className="table-responsive">
                <table className="table admin-table">
                  <thead>
                    <tr>
                      <th>نام محصول</th>
                      <th>برند</th>
                      <th>موجودی فعلی</th>
                      <th>وضعیت</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => {
                      const stock = Number(product.stock ?? 10);
                      return (
                        <tr key={product.id}>
                          <td>{product.name}</td>
                          <td>{product.brand}</td>
                          <td>
                            <input
                              className="form-control admin-stock-input"
                              type="number"
                              min="0"
                              value={stock}
                              onChange={(event) =>
                                updateStock(product.id, event.target.value)
                              }
                            />
                          </td>
                          <td>
                            <span className={stock > 0 ? "stock-available" : "stock-unavailable"}>
                              {stock > 0 ? "موجود" : "ناموجود"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeSection === "users" && (
            <section className="admin-panel-card">
              <div className="admin-card-heading">
                <h3>کاربران ثبت‌نام‌شده</h3>
              </div>
              <div className="table-responsive">
                <table className="table admin-table">
                  <thead>
                    <tr>
                      <th>نام</th>
                      <th>ایمیل</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {users.length === 0 && (
                  <p className="admin-empty">هنوز کاربری ثبت‌نام نکرده است.</p>
                )}
              </div>
            </section>
          )}

          {activeSection === "categories" && (
            <section className="admin-panel-card">
              <h3>دسته‌بندی‌های محصولات</h3>
              <div className="admin-category-list">
                {["زنانه", "مردانه", "یونیسکس"].map((category) => (
                  <div key={category}>
                    <span>{category}</span>
                    <strong>
                      {products.filter((p) => p.gender === category).length} محصول
                    </strong>
                  </div>
                ))}
              </div>
              <p className="admin-note">
                دسته‌بندی محصولات بر اساس فیلد جنسیت در اطلاعات محصولات ساخته می‌شود.
              </p>
            </section>
          )}

          {activeSection === "orders" && (
            <section className="admin-panel-card">
              <div className="admin-card-heading"><h3>مدیریت سفارش‌ها</h3></div>
              <div className="table-responsive">
                <table className="table admin-table">
                  <thead><tr><th>شماره سفارش</th><th>مشتری</th><th>تاریخ</th><th>مبلغ</th><th>وضعیت</th><th>تغییر وضعیت</th></tr></thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customer?.name || "—"}<br /><small>{order.customer?.phone || ""}</small></td>
                        <td>{order.createdAt ? new Date(order.createdAt).toLocaleDateString("fa-IR") : "—"}</td>
                        <td>{formatPrice(order.total)}</td>
                        <td>{({ pending: "در انتظار بررسی", processing: "در حال آماده‌سازی", shipped: "ارسال‌شده", delivered: "تحویل‌شده", cancelled: "لغوشده" })[order.status] || order.status}</td>
                        <td>
                          <select className="form-select" value={order.status} onChange={(event) => onUpdateOrderStatus?.(order.id, event.target.value)}>
                            <option value="pending">در انتظار بررسی</option><option value="processing">در حال آماده‌سازی</option><option value="shipped">ارسال‌شده</option><option value="delivered">تحویل‌شده</option><option value="cancelled">لغوشده</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {orders.length === 0 && <p className="admin-empty">هنوز سفارشی ثبت نشده است.</p>}
              </div>
            </section>
          )}

          {activeSection === "discounts" && (
            <section className="admin-panel-card">
              <h3>مدیریت کدهای تخفیف</h3>
              <p className="admin-note">تخفیف‌های محصولات از بخش ویرایش محصول تنظیم می‌شوند؛ کدهای این قسمت در سبد خرید قابل استفاده‌اند.</p>
              <form onSubmit={addCoupon} className="admin-product-form">
                <div className="admin-form-grid">
                  <label>کد تخفیف<input className="form-control" value={couponForm.code} onChange={(e) => setCouponForm((old) => ({ ...old, code: e.target.value }))} placeholder="مثلاً LUMIERE15" /></label>
                  <label>درصد تخفیف<input className="form-control" type="number" min="1" max="100" value={couponForm.discount} onChange={(e) => setCouponForm((old) => ({ ...old, discount: e.target.value }))} /></label>
                  <label>حداقل مبلغ خرید (تومان)<input className="form-control" type="number" min="0" value={couponForm.minPurchase} onChange={(e) => setCouponForm((old) => ({ ...old, minPurchase: e.target.value }))} /></label>
                  <label>تاریخ انقضا<input className="form-control" type="date" value={couponForm.expiresAt} onChange={(e) => setCouponForm((old) => ({ ...old, expiresAt: e.target.value }))} /></label>
                </div>
                <div className="admin-form-actions"><button className="admin-add-button" type="submit">افزودن کد تخفیف</button></div>
              </form>
              <div className="table-responsive mt-4">
                <table className="table admin-table"><thead><tr><th>کد</th><th>درصد</th><th>حداقل خرید</th><th>انقضا</th><th>وضعیت</th><th>عملیات</th></tr></thead>
                  <tbody>{coupons.map((coupon) => <tr key={coupon.id}><td>{coupon.code}</td><td>{coupon.discount}٪</td><td>{formatPrice(coupon.minPurchase)}</td><td>{coupon.expiresAt || "بدون تاریخ"}</td><td>{coupon.active === false ? "غیرفعال" : "فعال"}</td><td><div className="admin-row-actions"><button type="button" title="فعال/غیرفعال" onClick={() => toggleCoupon(coupon.id)}><i className="fa-solid fa-toggle-on" /></button><button type="button" title="حذف" onClick={() => deleteCoupon(coupon.id)}><i className="fa-solid fa-trash" /></button></div></td></tr>)}</tbody>
                </table>
                {coupons.length === 0 && <p className="admin-empty">هنوز کد تخفیفی تعریف نشده است.</p>}
              </div>
              <h3 className="mt-4">تخفیف محصولات</h3>
              <div className="table-responsive"><table className="table admin-table"><thead><tr><th>محصول</th><th>قیمت اصلی</th><th>تخفیف</th></tr></thead><tbody>{products.filter((p) => Number(p.discount) > 0).map((p) => <tr key={p.id}><td>{p.name}</td><td>{formatPrice(p.price)}</td><td>{p.discount}٪</td></tr>)}</tbody></table></div>
            </section>
          )}

          {activeSection === "reports" && (
            <section className="admin-panel-card">
              <h3>گزارش فروش</h3>
              <div className="admin-stats">
                <div className="admin-stat-card"><span><i className="fa-solid fa-bag-shopping" /></span><div><strong>{orders.length.toLocaleString("fa-IR")}</strong><small>کل سفارش‌ها</small></div></div>
                <div className="admin-stat-card"><span><i className="fa-solid fa-truck" /></span><div><strong>{completedOrders.length.toLocaleString("fa-IR")}</strong><small>سفارش‌های تحویل‌شده</small></div></div>
                <div className="admin-stat-card"><span><i className="fa-solid fa-coins" /></span><div><strong className="admin-stat-price">{formatPrice(totalSales)}</strong><small>درآمد سفارش‌های تحویل‌شده</small></div></div>
              </div>
              <div className="table-responsive mt-4"><table className="table admin-table"><thead><tr><th>شماره سفارش</th><th>مشتری</th><th>مبلغ</th><th>وضعیت</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td>{order.id}</td><td>{order.customer?.name || "—"}</td><td>{formatPrice(order.total)}</td><td>{({ pending: "در انتظار بررسی", processing: "در حال آماده‌سازی", shipped: "ارسال‌شده", delivered: "تحویل‌شده", cancelled: "لغوشده" })[order.status] || order.status}</td></tr>)}</tbody></table></div>
            </section>
          )}

          {activeSection === "settings" && (
            <section className="admin-panel-card">
              <h3>تنظیمات سایت</h3>
              <p className="admin-note">
                اطلاعات پایه فروشگاه در این بخش قرار می‌گیرد.
              </p>
              <div className="admin-settings-info">
                <div><span>نام فروشگاه</span><strong>LUMIÈRE</strong></div>
                <div><span>واحد قیمت</span><strong>تومان</strong></div>
                <div><span>ذخیره اطلاعات</span><strong>مرورگر (LocalStorage)</strong></div>
              </div>
            </section>
          )}

        </div>
      </main>
    </div>
  );
}

export default AdminPanel;
