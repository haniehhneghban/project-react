
function Footer({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">

          <div className="col-md-4">
            <h3 className="brand text-white">LUMIÈRE</h3>
            <p>رایحه‌ای ماندگار، برای لحظه‌هایی خاص.</p>
          </div>

          <div className="col-md-4">
            <h5>دسترسی سریع</h5>

            <button onClick={() => setPage('home')}>
              خانه
            </button>

            <button onClick={() => setPage('shop')}>
              فروشگاه عطر
            </button>

            <button onClick={() => setPage('about')}>
              درباره ما
            </button>
          </div>

          <div className="col-md-4">
            <h5>ارتباط با ما</h5>
            <p>پشتیبانی و پاسخگویی به شما</p>
            <p>اینستاگرام: Lumiere.perfume</p>
          </div>

        </div>

        <div className="footer-bottom">
          تمامی حقوق این سایت متعلق به فروشگاه لومیر است.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
