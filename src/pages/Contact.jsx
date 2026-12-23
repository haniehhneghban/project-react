import Footer from "../Footer";

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    alert('پیام شما ثبت شد.');
  }

  return (
    <>
    <div className="contact-page">

      {/* کارت‌های اطلاعات تماس */}
      <section className="contact-info-grid">

        <div className="contact-info-card">
          <i className="fa-regular fa-clock"></i>
          <h3>ساعات پاسخ‌گویی</h3>
          <p>۹ صبح تا ۹ شب</p>
        </div>

        <div className="contact-info-card">
          <i className="fa-solid fa-location-dot"></i>
          <h3>آدرس فروشگاه</h3>
          <p>برای دریافت نشانی با پشتیبانی تماس بگیرید.</p>
        </div>

        <div className="contact-info-card">
          <i className="fa-regular fa-envelope"></i>
          <h3>ایمیل ما</h3>
          <p>support@lumiere.example</p>
        </div>

        <div className="contact-info-card">
          <i className="fa-solid fa-phone"></i>
          <h3>شماره تماس</h3>
          <p>۰۲۱-۱۲۳۴۵۶۷۸</p>
        </div>

      </section>

      {/* فرم تماس و تصویر */}
      <section className="contact-main">

        <div className="contact-form-box">
          <h2>
            تماس با ما
            <i className="fa-solid fa-paper-plane"></i>
          </h2>

          <p className="contact-form-subtitle">
            پیام خود را برای ما ارسال کنید.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="contact-input-row">
              <input
                type="text"
                placeholder="نام و نام خانوادگی *"
                required
              />

              <input
                type="email"
                placeholder="ایمیل شما *"
                required
              />
            </div>

            <select required defaultValue="">
              <option value="" disabled>موضوع پیام</option>
              <option value="order">پیگیری سفارش</option>
              <option value="product">مشاوره انتخاب عطر</option>
              <option value="other">سایر موارد</option>
            </select>

            <textarea
              placeholder="متن پیام شما *"
              rows="5"
              required
            />

            <button type="submit" className="contact-submit-btn">
              ارسال پیام
              <i className="fa-solid fa-paper-plane"></i>
            </button>

          </form>
        </div>

        <div className="contact-image-box">
          <img src="/img/p4.jpeg" alt="عطر لومیر" />

          <div className="contact-image-text">
            <h2>با ما در ارتباط باشید...</h2>
            <span>♡</span>
          </div>
        </div>

      </section>

      {/* شبکه‌های اجتماعی و نقشه */}
      <section className="contact-bottom">

        <div className="contact-social">
          <h3>ما را در شبکه‌های اجتماعی دنبال کنید</h3>

          <div className="contact-social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="https://t.me" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-telegram"></i>
            </a>

            <a href="https://whatsapp.com" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>

        <div className="contact-map">
          <h3>
            <i className="fa-solid fa-location-dot"></i>
            موقعیت مکانی ما
          </h3>

          <div className="contact-map-placeholder">
            <span className="map-roads"></span>
            <div className="map-marker">
              <i className="fa-solid fa-location-dot"></i>
              <strong>لومیر</strong>
            </div>
            <p>نقشه فروشگاه لومیر</p>
          </div>
        </div>

      </section>
    </div>
    </>
  );
}