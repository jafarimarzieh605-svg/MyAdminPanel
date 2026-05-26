"use client";

import { useState } from "react";

export default function ProductsTable({ products, setProducts }) {
  const [openModal, setOpenModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const [form, setForm] = useState({
    title: "",
    quantity: "",
    price: "",
  });

  const openAdd = () => {
    setEditItem(null);
    setForm({ title: "", quantity: "", price: "" });
    setOpenModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm(item);
    setOpenModal(true);
  };

  const saveHandler = () => {
    if (!form.title) return;

    if (editItem) {
      setProducts(
        products.map((p) =>
          p.id === editItem.id ? { ...p, ...form } : p
        )
      );
    } else {
      setProducts([
        ...products,
        { id: Date.now(), ...form },
      ]);
    }

    setOpenModal(false);
  };

  const deleteHandler = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Products Dashboard</h2>
          <p style={styles.subtitle}>
            Manage your store products
          </p>
        </div>

        <button style={styles.addBtn} onClick={openAdd}>
          + Add Product
        </button>
      </div>

      {/* TABLE CARD */}
      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Price ($)</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p, index) => (
              <tr key={p.id}>
                <td style={styles.id}>#{index + 1}</td>

                <td style={styles.productCell}>
                  <div style={styles.avatar}>
                    🛍️
                  </div>
                  <span>{p.title}</span>
                </td>

                <td>
                  <span style={styles.qty}>
                    {p.quantity}
                  </span>
                </td>

                <td style={styles.price}>
                  ${p.price}
                </td>

                <td>
                  <button
                    style={styles.editBtn}
                    onClick={() => openEdit(p)}
                  >
                    Edit
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteHandler(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {openModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3>
              {editItem ? "Edit Product" : "Add Product"}
            </h3>

            <input
              placeholder="Product Name"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <input
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: e.target.value })
              }
            />

            <input
              placeholder="Price"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />

            <button
              style={styles.saveBtn}
              onClick={saveHandler}
            >
              Save
            </button>

            <button
              style={styles.cancelBtn}
              onClick={() => setOpenModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= UI STYLE ================= */

const styles = {
  page: {
    padding: 24,
    background: "#f4f6fb",
    minHeight: "100vh",
    fontFamily: "sans-serif",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 20,
    alignItems: "center",
  },

  title: {
    margin: 0,
    fontSize: 22,
    fontWeight: 700,
  },

  subtitle: {
    margin: 0,
    fontSize: 13,
    color: "#666",
  },

  addBtn: {
    background: "#4f46e5",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: 10,
    cursor: "pointer",
  },

  card: {
    background: "white",
    borderRadius: 14,
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  productCell: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "12px 0",
  },

  avatar: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    background: "#eef2ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  id: {
    color: "#888",
  },

  qty: {
    padding: "4px 8px",
    background: "#ecfdf5",
    borderRadius: 6,
    color: "#059669",
    fontSize: 12,
  },

  price: {
    fontWeight: 600,
    color: "#111",
  },

  editBtn: {
    marginRight: 8,
    background: "#e0f2fe",
    border: "none",
    padding: "6px 10px",
    borderRadius: 8,
    cursor: "pointer",
  },

  deleteBtn: {
    background: "#fee2e2",
    border: "none",
    padding: "6px 10px",
    borderRadius: 8,
    cursor: "pointer",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    background: "white",
    padding: 20,
    borderRadius: 14,
    width: 320,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  saveBtn: {
    background: "#4f46e5",
    color: "white",
    border: "none",
    padding: 10,
    borderRadius: 10,
  },

  cancelBtn: {
    background: "#e5e7eb",
    border: "none",
    padding: 10,
    borderRadius: 10,
  },
};