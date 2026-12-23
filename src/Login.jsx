import { useState } from "react";
import "./Login.css";
import Footer from "./Footer";

const ADMIN_PASSWORD = "123";
const USERS_KEY = "hani";

function Login({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      showMessage("لطفاً همه فیلدهای ضروری را تکمیل کنید.");
      return;
    }

    if (mode === "login" && password === ADMIN_PASSWORD) {
      onLogin?.("admin");
      return;
    }

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    if (mode === "signup") {
      if (!name.trim()) {
        showMessage("لطفاً نام و نام خانوادگی را وارد کنید.");
        return;
      }
      if (password.length < 6) {
        showMessage("رمز عبور باید حداقل ۶ کاراکتر باشد.");
        return;
      }
      if (password !== confirmPassword) {
        showMessage("تکرار رمز عبور با رمز عبور یکسان نیست.");
        return;
      }
      if (users.some((user) => user.email.toLowerCase() === email.trim().toLowerCase())) {
        showMessage("با این ایمیل قبلاً ثبت‌نام شده است. وارد حساب خود شوید.");
        return;
      }

      const newUser = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      };

      localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
      showMessage("ثبت‌نام با موفقیت انجام شد. اکنون وارد فروشگاه می‌شوید.", "success");
      setTimeout(() => onLogin?.("shop"), 2000);
      return;
    }

    const existingUser = users.find(
      (user) => user.email === email.trim().toLowerCase()
    );

    if (existingUser && existingUser.password !== password) {
      showMessage("رمز عبور این حساب درست نیست.");
      return;
    }

    if (!existingUser) {
      localStorage.setItem("lumiere-guest", "true");
    } else {
      localStorage.setItem("lumiere-current-user", JSON.stringify({
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        remember,
      }));
    }

    onLogin?.("cart");
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setMessage("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <main className="lumiere-login-page" dir="rtl">
      <section className="lumiere-login-hero">
        <div className="lumiere-login-art" aria-label="عطر و گل‌های رز">
          <div className="lumiere-art-caption">
          </div>
        </div>

        <div className="lumiere-form-side">
          <div className="lumiere-login-card">
            <div className="lumiere-tabs" role="tablist" aria-label="ورود یا ثبت نام">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                className={mode === "login" ? "lumiere-tab active" : "lumiere-tab"}
                onClick={() => switchMode("login")}
              >
                <i className="fa-solid fa-user" /> ورود به حساب
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                className={mode === "signup" ? "lumiere-tab active" : "lumiere-tab"}
                onClick={() => switchMode("signup")}
              >
                <i className="fa-solid fa-user-plus" /> ثبت نام
              </button>
            </div>

            <div className="lumiere-form-heading">
              <h2>
                {mode === "login" ? "ورود به حساب کاربری" : "ایجاد حساب کاربری"}
                <span className="lumiere-flower">✿</span>
              </h2>
              <p>
                {mode === "login"
                  ? "برای ادامه، وارد حساب کاربری خود شوید."
                  : "به خانواده لومیر خوش آمدید؛ اطلاعات خود را وارد کنید."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="lumiere-form">
              {mode === "signup" && (
                <label className="lumiere-input-wrap">
                  <input
                    type="text"
                    placeholder="نام و نام خانوادگی"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                  <i className="fa-regular fa-user" />
                </label>
              )}

              <label className="lumiere-input-wrap">
                <input
                  type="text"
                  placeholder="شماره موبایل یا ایمیل"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                />
                <i className="fa-regular fa-envelope" />
              </label>

              <label className="lumiere-input-wrap">
                <input
                  type="password"
                  placeholder="رمز عبور"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                />
                <i className="fa-solid fa-lock" />
              </label>

              {mode === "signup" && (
                <label className="lumiere-input-wrap">
                  <input
                    type="password"
                    placeholder="تکرار رمز عبور"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                  <i className="fa-solid fa-lock" />
                </label>
              )}

              {mode === "login" && (
                <div className="lumiere-form-options">
                  <label className="lumiere-remember">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <span>مرا به خاطر بسپار</span>
                  </label>
                  <button
                    type="button"
                    className="lumiere-text-button"
                    onClick={() => showMessage("بازیابی رمز عبور در نسخه بدون بک‌اند فعال نیست.", "info")}
                  >
                    رمز عبور را فراموش کرده‌اید؟
                  </button>
                </div>
              )}

              {message && (
                <p className={`lumiere-message ${messageType}`} role="status">
                  {message}
                </p>
              )}

              <button type="submit" className="lumiere-submit">
                {mode === "login" ? "ورود" : "ثبت نام"}
                <i className="fa-solid fa-arrow-left" />
              </button>
            </form>

            {mode === "login" && (
              <>
                <div className="lumiere-or"><span>یا ورود با</span></div>
                <div className="lumiere-socials">
                  <button type="button" aria-label="ورود با گوگل" onClick={() => showMessage("ورود با گوگل در این نسخه فعال نیست.", "info")}>
                    <i className="fa-brands fa-google" />
                  </button>
                  <button type="button" aria-label="ورود با تلگرام" onClick={() => showMessage("ورود با تلگرام در این نسخه فعال نیست.", "info")}>
                    <i className="fa-brands fa-telegram" />
                  </button>
                  <button type="button" aria-label="ورود با اینستاگرام" onClick={() => showMessage("ورود با اینستاگرام در این نسخه فعال نیست.", "info")}>
                    <i className="fa-brands fa-instagram" />
                  </button>
                </div>
              </>
            )}

            <div className="lumiere-card-bottom m-3">
              <span>{mode === "login" ? "حساب کاربری ندارید؟" : "قبلاً ثبت‌نام کرده‌اید؟"}</span>
              <button
                type="button"
                onClick={() => switchMode(mode === "login" ? "signup" : "login")}
              >
                {mode === "login" ? "ثبت نام کنید" : "وارد شوید"}
                <i className="fa-solid fa-user-plus" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Login;
