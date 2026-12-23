import Footer from "../Footer";

export default function About() {
  const features = [
    { icon: 'fa-headset', title: 'پشتیبانی ۲۴ ساعته', description: 'همراه شما در تمام مراحل خرید' },
    { icon: 'fa-truck-fast', title: 'ارسال سریع', description: 'دریافت سفارش در کوتاه‌ترین زمان' },
    { icon: 'fa-tag', title: 'قیمت مناسب', description: 'خریدی مطمئن با قیمت مناسب' },
    { icon: 'fa-gem', title: 'تنوع رایحه‌ها', description: 'انتخاب از میان رایحه‌های متنوع' },
    { icon: 'fa-shield-halved', title: 'تضمین اصالت کالا', description: 'اطمینان از اصالت محصولات' },
  ];

  return (
    <>
    <div className="about-page">

      {/* بخش معرفی برند */}
      <section className="about-intro">

        <div className="about-image">
          <img src="/img/p2.jpeg" alt="عطر لومیر" />
        </div>

        <div className="about-intro-text">
          <span className="about-eyebrow">WELCOME TO LUMIÈRE</span>

          <h1>داستان ما، از یک رایحه شروع شد...</h1>

          <p>
            فروشگاه لومیر با عشق به زیبایی و عطر، با هدف ارائه
            بهترین و خاص‌ترین عطرها، فعالیت خود را آغاز کرده است.
          </p>

          <p>
            ما اینجا هستیم تا به شما کمک کنیم رایحه‌ای متناسب
            با شخصیت و سلیقه‌تان پیدا کنید.
          </p>

          <p>
            در لومیر، هر رایحه داستانی منحصربه‌فرد دارد.
          </p>

          <span className="about-signature">LUMIÈRE</span>
        </div>

      </section>

      {/* بخش ماموریت برند */}
      <section className="about-mission">
        <span className="about-eyebrow">OUR MISSION</span>
        <h2>ماموریت ما چیست؟</h2>

        <p>
          ارائه عطرهایی باکیفیت، ایجاد تجربه خرید لذت‌بخش
          و کمک به انتخاب رایحه‌ای متناسب با شخصیت شما،
          مهم‌ترین هدف ما در لومیر است.
        </p>

        <span className="about-mission-icon">
          <i className="fa-solid fa-spa"></i>
        </span>
      </section>

      {/* بخش ویژگی‌های فروشگاه */}
      <section className="about-features">

        <div className="about-section-heading">
          <span className="about-eyebrow">WHY LUMIÈRE?</span>
          <h2>چرا لومیر را انتخاب کنید؟</h2>
          <p>تجربه‌ای متفاوت از انتخاب و خرید عطر</p>
        </div>

        <div className="about-features-grid">
          {features.map((feature, index) => (
            <div className="about-feature-card" key={index}>
              <div className="about-feature-icon">
                <i className={`fa-solid ${feature.icon}`}></i>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

      </section>

      {/* جمله پایانی */}
      <section className="about-quote">
        <i className="fa-solid fa-quote-right"></i>
        <h2>هر رایحه، امضای خاص شماست.</h2>
        <span>LUMIÈRE PERFUME</span>
      </section>
    </div>
      </>
  );
}