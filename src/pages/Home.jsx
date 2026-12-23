import PopularPerfumes from '../components/Home/PopularPerfumes';
import PromoBanners from '../components/Home/PromoBanners';
import ProductsSection from '../components/Home/ProductsSection';

export default function Home({ addToCart, showProductDetails }) {
  return (
  <div className="home-page">
          <section className="hero-banner">
        <div className="hero-inner">
          <h1 className="hero-title">عطر امضای شخصیت شما</h1>
          <p className="hero-subtitle">
            بیش از یک رایحه... یک حس متفاوت
          </p>
        </div>
      </section>

      <PopularPerfumes
        addToCart={addToCart}
        showProductDetails={showProductDetails}
      />

      <PromoBanners />

      <ProductsSection
        addToCart={addToCart}
        showProductDetails={showProductDetails}
      />
    </div>
  );}