import Link from "next/link";

import styles from "./LoginForm.module.css";

function LoginForm() {
  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <div className={styles.logo}></div>

        <h1 className={styles.title}>
          فرم ورود
        </h1>

        <form className={styles.form}>
          <input
            type="text"
            placeholder="نام کاربری"
          />

          <input
            type="password"
            placeholder="رمز عبور"
          />

          <button type="submit">
            ورود
          </button>
        </form>

        <Link
          href="/register"
          className={styles.registerText}
        >
          ایجاد حساب کاربری
        </Link>
      </div>
    </section>
  );
}

export default LoginForm;