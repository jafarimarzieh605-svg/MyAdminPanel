import styles from "./LoginForm.module.css";

function LoginForm() {
  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <div className={styles.logo}></div>

        <h1 className={styles.title}>فرم ورود</h1>

        <form className={styles.form}>
          <input type="text" placeholder="نام کاربری" />

          <input type="password" placeholder="رمز عبور" />

          <button type="submit">ورود</button>
        </form>

        <p className={styles.registerText}>
          ایجاد حساب کاربری
        </p>
      </div>
    </section>
  );
}

export default LoginForm;