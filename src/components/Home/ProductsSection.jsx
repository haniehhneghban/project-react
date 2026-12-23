
  import ProductCard from './ProductCard';

  export const products = [
    {
      id: 1,
      title: 'Baccarat Rouge 540',
      brand: 'Maison Francis Kurkdjian',
      description: 'رایحه‌ای گرم، شیرین و لوکس با نت‌های زعفران، یاس و چوب عنبر.',
      price: '15.000.000',
      image: '/img/p5.jpeg',
      gender: 'مشترک',
      size: '70ml',
      color: 'کهربایی'
    },
    {
      id: 2,
      title: 'Yves Saint Laurent Libre',
      brand: 'Yves Saint Laurent',
      description: 'عطری گرم و گلی با ترکیبی از اسطوخودوس، شکوفه پرتقال و وانیل.',
      price: '26.000.000',
      image: '/img/p6.jpeg',
      gender: 'زنانه',
      size: '90ml',
      color: 'طلایی'
    },
    {
      id: 3,
      title: 'Creed Aventus',
      brand: 'Creed',
      description: 'رایحه‌ای چوبی و میوه‌ای با نت‌های آناناس، انگور سیاه و مشک.',
      price: '40.000.000',
      image: '/img/p7.jpeg',
      gender: 'مردانه',
      size: '100ml',
      color: 'نقره‌ای'
    },
    {
      id: 4,
      title: 'Versace Bright Crystal',
      brand: 'Versace',
      description: 'عطری خنک و لطیف با رایحه انار، یوزو، گل صدتومانی و مشک.',
      price: '17.000.000',
      image: '/img/p8.jpeg',
      gender: 'زنانه',
      size: '90ml',
      color: 'صورتی'
    },
  ];

  export default function ProductsSection({ showProductDetails, addToCart }) {
    return (
      <section className="page-section">
        <div className="section-header">
          <h2 className="section-title">محصولات</h2>
        </div>

        <div className="products-grid">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              addToCart={addToCart}
              showProductDetails={showProductDetails}
            />
          ))}
        </div>
      </section>
    );
  }
