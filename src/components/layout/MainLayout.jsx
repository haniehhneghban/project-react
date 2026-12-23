import Header from './Header';
import Footer from './Footer';

export default function MainLayout({
  children,
  setPage,
  cartCount,
  products,
  showProductDetails
}) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <Header
        setPage={setPage}
        cartCount={cartCount}
        products={products}
        showProductDetails={showProductDetails}
      />

      <main className="flex-grow">
        {children}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}