export default function PromoBanners() {
  const banners = [
    {
      id: 1,
      title: 'زیبایی در جزئیات',
      subtitle: 'کشف عطرهای لوکس با ماندگاری بالا',
      cta: 'مشاهده مجموعه ←',
      image: '/img/p3.jpeg', // تصویر پوستر اول در پوشه public/pimg
    },
    {
      id: 2,
      title: 'عطری برای هر حال و هوا',
      subtitle: 'انتخاب رایحه مناسب برای داستان شما',
      cta: 'خرید کنید ←',
      image: '/img/p1.jpeg', // تصویر پوستر دوم در پوشه public/pimg
    },
  ];

  return (
    <section className="page-section">
      <div className="promo-grid">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="promo-card"
            style={{ backgroundImage: `url(${banner.image})` }}
          >
            <div className="promo-overlay" />
            <div className="promo-content">
              <h3 className="promo-title">{banner.title}</h3>
              <p className="promo-subtitle">{banner.subtitle}</p>
              <button type="button" className="promo-btn">
                {banner.cta}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}