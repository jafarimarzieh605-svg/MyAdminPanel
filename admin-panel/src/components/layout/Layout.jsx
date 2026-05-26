import Sidebar from "./Sidebar";
import Header from "./Header";

import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <div className={styles.container}>
      <Sidebar />

      <main className={styles.content}>
        <Header />

        {children}
      </main>
    </div>
  );
}

export default Layout;