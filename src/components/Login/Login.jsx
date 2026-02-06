import styles from "./login.module.scss";
import LogoImage from "../../assets/images/logo.png";
import LoginHeroImage from "../../assets/images/login-hero.png";
import EyeIcon from "../../assets/images/icon-eye-light.svg";
import EyeBlockedIcon from "../../assets/images/icon-eye-blocked.svg";
import { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className={styles.login}>
      <section className={styles.login__left}>
        <img className={styles.login__left__logo} src={LogoImage} alt="Team Achieve's logo" />

        <img className={styles.login__left__image} src={LoginHeroImage} alt="Login hero" />

        <div className={styles.login__left__textBox}>
          <h2 className={styles.login__left__heading}>Team Achieve</h2>
          <h3 className={styles.login__left__subheading}>Your perfect solution for funding your desires</h3>
        </div>
      </section>

      <section className={styles.login__right}>
        <div className={styles.login__right__content}>
          <h1 className={styles.login__right__title}>Welcome Back</h1>
          <p className={styles.login__right__subtitle}>Enter your email address and password to access your account.</p>

          <div className={styles.login__right__formItem}>
            <label htmlFor="login-email-address">
              Email Address <span>*</span>
            </label>
            <input
              type="email"
              id="login-email-address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder="Enter your email"
            />
          </div>

          <div className={styles.login__right__formItem}>
            <label htmlFor="login-passsword">
              Password <span>*</span>
            </label>
            <div className={styles.login__right__formPassword}>
              <input
                type={showPassword ? "text" : "password"}
                id="login-passsword"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button className={styles.login__right__showPasswordBtn} onClick={() => setShowPassword((old) => !old)}>
                {!showPassword && <img src={EyeIcon} alt="show password" />}
                {showPassword && <img src={EyeBlockedIcon} alt="show password" />}
              </button>
            </div>
            <div className={styles.login__right__formPassword__under}>
              <div className={styles.login__right__rememberMe}>
                <input
                  type="checkbox"
                  id="login-remember-me"
                  value={rememberMe}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setRememberMe(true);
                    } else {
                      setRememberMe(false);
                    }
                  }}
                />
                <label htmlFor="login-remember-me">Remember me</label>
              </div>

              <button className={styles.login__right__forgotPassword}>Forgot Password?</button>
            </div>
          </div>

          <button className={styles.login__right__formBtn}>Sign in</button>
          <p className={styles.login__right__signUp}>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            Don't have an account? <a href="#">Sign up</a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
