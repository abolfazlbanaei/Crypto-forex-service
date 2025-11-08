import React from "react";
import styles from "./Layout.module.css";

function Layout({ children, isLoggedIn, setShowLoginPage, setIsLoggedIn }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Crypto & Forex Service</h1>
        <nav className={styles.nav}>
          <button onClick={() => setIsLoggedIn(false)}>Back</button>
          <button>
            
            <a href="https://www.tradingview.com/chart">Markets</a>
          </button>
          <button>
            <a href="https://coinmarketcap.com/">Coin Market</a>
          </button>
          <button>About</button>
          <button onClick={() => setShowLoginPage(true)}>
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>Developed by Abolfazl Banaei ❤️</p>
      </footer>
    </div>
  );
}

export default Layout;
