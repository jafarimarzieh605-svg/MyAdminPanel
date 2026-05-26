import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div style={styles.container}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div>
          <div style={styles.logoBox}>
            <div style={styles.logoCircle}>A</div>

            <div>
              <h2 style={styles.logo}>Admin Panel</h2>

              <p style={styles.logoText}>
                Product Management
              </p>
            </div>
          </div>

          {/* NAVIGATION */}
          <nav style={styles.nav}>
            <Link
              href="/dashboard"
              style={styles.link}
            >
              🏠 Dashboard
            </Link>

            <Link
              href="/dashboard/products"
              style={styles.link}
            >
              🛍 Products
            </Link>

            <Link
              href="/dashboard/orders"
              style={styles.link}
            >
              📦 Orders
            </Link>

            <Link
              href="/dashboard/users"
              style={styles.link}
            >
              👥 Users
            </Link>

            <Link
              href="/dashboard/settings"
              style={styles.link}
            >
              ⚙ Settings
            </Link>
          </nav>
        </div>

        {/* BOTTOM */}
        <div style={styles.bottomBox}>
          <div style={styles.userCard}>
            <div style={styles.avatar}>
              AJ
            </div>

            <div>
              <h4 style={styles.userName}>
                Admin User
              </h4>

              <p style={styles.userRole}>
                Administrator
              </p>
            </div>
          </div>

          <Link
            href="/login"
            style={styles.logoutBtn}
          >
            Logout
          </Link>
        </div>
      </aside>

      {/* MAIN */}
      <main style={styles.main}>
        {/* HEADER */}
        <header style={styles.header}>
          <div>
            <h2 style={styles.headerTitle}>
              Dashboard
            </h2>

            <p style={styles.headerText}>
              Welcome back to your admin panel
            </p>
          </div>

          <div style={styles.headerRight}>
            <input
              type="text"
              placeholder="Search..."
              style={styles.search}
            />

            <div style={styles.notification}>
              🔔
            </div>

            <div style={styles.profile}>
              AJ
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <section style={styles.content}>
          {children}
        </section>
      </main>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#f5f7fb",
    fontFamily: "sans-serif",
  },

  /* SIDEBAR */

  sidebar: {
    width: 270,
    background: "#111827",
    color: "white",
    padding: 24,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "4px 0 20px rgba(0,0,0,0.08)",
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    marginBottom: 40,
  },

  logoCircle: {
    width: 50,
    height: 50,
    borderRadius: 14,
    background: "#4f46e5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 22,
  },

  logo: {
    margin: 0,
    fontSize: 22,
    fontWeight: 700,
  },

  logoText: {
    margin: 0,
    color: "#9ca3af",
    fontSize: 12,
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  link: {
    textDecoration: "none",
    color: "#d1d5db",
    padding: "14px 16px",
    borderRadius: 14,
    background: "#1f2937",
    transition: "0.2s",
    fontSize: 15,
    fontWeight: 500,
  },

  bottomBox: {
    marginTop: 30,
  },

  userCard: {
    background: "#1f2937",
    borderRadius: 16,
    padding: 14,
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: "50%",
    background: "#4f46e5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
  },

  userName: {
    margin: 0,
    fontSize: 14,
  },

  userRole: {
    margin: 0,
    fontSize: 12,
    color: "#9ca3af",
  },

  logoutBtn: {
    display: "block",
    textAlign: "center",
    textDecoration: "none",
    background: "#dc2626",
    color: "white",
    padding: "12px",
    borderRadius: 14,
    fontWeight: 600,
  },

  /* MAIN */

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    height: 85,
    background: "white",
    padding: "0 28px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #e5e7eb",
  },

  headerTitle: {
    margin: 0,
    fontSize: 24,
  },

  headerText: {
    margin: 0,
    color: "#6b7280",
    fontSize: 13,
  },

  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },

  search: {
    width: 220,
    padding: "12px 14px",
    borderRadius: 12,
    border: "1px solid #d1d5db",
    outline: "none",
  },

  notification: {
    width: 42,
    height: 42,
    borderRadius: 12,
    background: "#eef2ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },

  profile: {
    width: 45,
    height: 45,
    borderRadius: "50%",
    background: "#4f46e5",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
  },

  /* CONTENT */

  content: {
    padding: 28,
  },
};