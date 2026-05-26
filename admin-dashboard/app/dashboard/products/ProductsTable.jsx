"use client";

export default function ProductsTable({
  products,
  setProducts,
  showToast,
}) {

  const deleteHandler = (id) => {
    const filtered = products.filter(
      (product) => product.id !== id
    );

    setProducts(filtered);

    showToast("Product Deleted");
  };

  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>

            <th style={styles.th}>
              Product
            </th>

            <th style={styles.th}>
              Quantity
            </th>

            <th style={styles.th}>Price</th>

            <th style={styles.th}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              style={styles.tr}
            >
              <td style={styles.td}>
                {product.id}
              </td>

              <td style={styles.td}>
                {product.title}
              </td>

              <td style={styles.td}>
                {product.quantity}
              </td>

              <td style={styles.td}>
                ${product.price}
              </td>

              <td style={styles.td}>
                <button
                  style={styles.deleteBtn}
                  onClick={() =>
                    deleteHandler(product.id)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


const styles = {
  wrapper: {
    background: "white",
    padding: 24,
    borderRadius: 20,
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    textAlign: "left",
    padding: 16,
    background: "#f9fafb",
    color: "#374151",
  },

  tr: {
    borderBottom: "1px solid #e5e7eb",
  },

  td: {
    padding: 16,
  },

  deleteBtn: {
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: 10,
    cursor: "pointer",
  },
};