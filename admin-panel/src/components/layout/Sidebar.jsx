import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div>
        <div className={styles.topSection}>
          <div className={styles.logo}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4m-18 5l9 4 9-4"
              />
            </svg>
          </div>

          <div>
            <h2>پنل مدیریت</h2>

            <p>Warehouse Admin Panel</p>
          </div>
        </div>

        <nav className={styles.menu}>
          <button className={styles.active}>
            <span>📦</span>
            مدیریت کالا
          </button>

          <button>
            <span>➕</span>
            افزودن محصول
          </button>

          <button>
            <span>🛒</span>
            سفارش ها
          </button>

          <button>
            <span>👤</span>
            کاربران
          </button>

          <button>
            <span>📊</span>
            گزارشات
          </button>

          <button>
            <span>⚙️</span>
            تنظیمات
          </button>
        </nav>
      </div>

      <div className={styles.bottomCard}>
        <div>
          <h3>مدیریت حرفه‌ای کالا</h3>

          <p>
            محصولات، سفارش‌ها و کاربران را
            سریع مدیریت کنید.
          </p>
        </div>

        <button>خروج از حساب</button>
      </div>
    </aside>
  );
}

export default Sidebar;