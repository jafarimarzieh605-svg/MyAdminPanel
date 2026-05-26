"use client";

import { useEffect, useMemo, useState } from "react";

import ProductsTable from "./ProductsTable";

export default function ProductsPage() {

  const defaultProducts = [
    {
      id: 1,
      title: "MacBook Pro M3",
      quantity: 12,
      price: 2500,
    },

    {
      id: 2,
      title: "iPhone 15 Pro",
      quantity: 20,
      price: 1200,
    },

    {
      id: 3,
      title: "Samsung S24 Ultra",
      quantity: 18,
      price: 1100,
    },

    {
      id: 4,
      title: "Apple Watch Series 9",
      quantity: 25,
      price: 500,
    },

    {
      id: 5,
      title: "Sony WH-1000XM5",
      quantity: 10,
      price: 350,
    },

    {
      id: 6,
      title: "iPad Air",
      quantity: 15,
      price: 800,
    },
  ];


  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [toast, setToast] = useState("");


  useEffect(() => {
    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(defaultProducts);

      localStorage.setItem(
        "products",
        JSON.stringify(defaultProducts)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "products",
      JSON.stringify(products)
    );
  }, [products]);


  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);


  const totalPrice = products.reduce(
    (acc, item) => acc + item.price,
    0
  );


  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };


  return (
    <div style={styles.container}>
      {/* TOAST */}

      {toast && (
        <div style={styles.toast}>
          {toast}
        </div>
      )}

      {/* HEADER */}

      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Products Dashboard
          </h1>

          <p style={styles.subtitle}>
            Manage your products professionally
          </p>
        </div>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={styles.search}
        />
      </div>

      {/* DASHBOARD CARDS */}

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Products</h3>

          <p>{products.length}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Inventory</h3>

          <p>
            {products.reduce(
              (acc, item) =>
                acc + item.quantity,
              0
            )}
          </p>
        </div>

        <div style={styles.card}>
          <h3>Total Revenue</h3>

          <p>${totalPrice}</p>
        </div>
      </div>

      {/* TABLE */}

      <ProductsTable
        products={filteredProducts}
        setProducts={setProducts}
        showToast={showToast}
      />
    </div>
  );
}


const styles = {
  container: {
    width: "100%",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 32,
    margin: 0,
    color: "#111827",
  },

  subtitle: {
    color: "#6b7280",
    marginTop: 8,
  },

  search: {
    width: 280,
    padding: "14px 16px",
    borderRadius: 14,
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: 14,
  },

  cards: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: 20,
    marginBottom: 30,
  },

  card: {
    background: "white",
    padding: 24,
    borderRadius: 20,
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  },

  toast: {
    position: "fixed",
    top: 30,
    right: 30,
    background: "#111827",
    color: "white",
    padding: "14px 22px",
    borderRadius: 14,
    zIndex: 999,
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
  },
};