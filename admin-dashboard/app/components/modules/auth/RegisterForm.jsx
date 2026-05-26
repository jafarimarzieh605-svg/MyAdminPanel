import Link from "next/link";

import styles from "./RegisterForm.module.css";

function RegisterForm() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.logo}></div>

        <h2 className={styles.title}>
          فرم ثبت نام
        </h2>

        <form className={styles.form}>
          <input
            type="text"
            placeholder="نام کاربری"
          />

          <input
            type="password"
            placeholder="رمز عبور"
          />

          <input
            type="password"
            placeholder="تکرار رمز عبور"
          />

          <button type="submit">
            ثبت نام
          </button>
        </form>

        <Link
          href="/login"
          className={styles.loginText}
        >
          حساب کاربری دارید؟
        </Link>
      </div>
    </div>
  );
}

export default RegisterForm;