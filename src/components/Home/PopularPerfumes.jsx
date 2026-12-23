import ProductCard from './ProductCard';

export const popularProducts = [
  {
    id: 1,
    title: 'Paco Rabanne 1 Million',
    price: '11.000.000',
    image: '/img/p9.jpeg',
    description: 'عطری گرم و شیرین با ترکیبی جذاب از رایحه‌های ادویه‌ای، چوبی و کهربایی. مناسب افرادی که رایحه‌های خاص و ماندگار را دوست دارند',
    brand : 'Paco Rabanne',
     gender: 'مردانه',
     size: '100ml',
     color: 'طلایی'
  },
  {
    id: 2,
    title: ' Chloé Eau de Parfum',
    price: '15.000.000',
    image: '/img/p10.jpeg',
     brand: 'Chloé',
     description: 'عطری گلی و لطیف با ترکیبی از گل صدتومانی، فریزیا و رز که در پایان با رایحه گرم چوب سدر و عنبر همراه می‌شود.',
      gender: 'زنانه',
  size: '70ml',
  color: 'صورتی'
  },
  {
    id: 3,
    title: 'Giorgio Armani Acqua di Giò',
    price: '20.000.000',
    image: '/img/p11.jpeg',
     brand: 'Giorgio Armani',
     description: 'عطری خنک و دریایی با ترکیبی از مرکبات، نت‌های دریایی و گیاهان معطر که حس تازگی و طراوت را منتقل می‌کند.',
      gender: 'مردانه',
  size: '100ml',
  color: 'طلایی'
  },
  {
    id: 4,
    title: 'Chanel Coco Mademoiselle  ',
    price: '50.000.000',
    image: '/img/p12.jpeg',
     brand: 'Chanel',
     description: 'عطری مرکباتی و گلی با ترکیبی از پرتقال، رز و یاس که با رایحه گرم وانیل و نعناع هندی کامل می‌شود.',
      gender: 'مردانه',
  size: '100ml',
  color: 'شفاف'
  },
];

export default function PopularPerfumes({ addToCart , showProductDetails}) {  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-[#3B232B]">
          مجموعه عطرهای محبوب
        </h2>
        <span className="text-sm text-gray-600 cursor-pointer hover:text-[#3B232B]">
          مشاهده همه ←
        </span>
      </div>

      {/* در موبایل ۲ ستونه و در دسکتاپ ۴ ستونه */}
      <div className="products-grid">
     {popularProducts.map((item) => (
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