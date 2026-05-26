import styles from "./ProductsTable.module.css";

function ProductsTable({
  products,
  setShowDeleteModal,
  setShowEditModal,
  setSelectedProduct,
  setShowAddModal,
}) {
  const deleteHandler = (product) => {
    setSelectedProduct(product);

    setShowDeleteModal(true);
  };

  const editHandler = (product) => {
    setSelectedProduct(product);

    setShowEditModal(true);
  };

  return (
    <div className={styles.container}>
      <p className={styles.title}>
        مدیریت کالا
      </p>

      <div className={styles.topSection}>
        <input
          type="text"
          placeholder="جستجو کالا"
        />

        <button
          className={styles.addButton}
          onClick={() =>
            setShowAddModal(true)
          }
        >
          افزودن محصول
        </button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>نام کالا</th>

            <th>موجودی</th>

            <th>قیمت</th>

            <th>شناسه کالا</th>

            <th>عملیات</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.title}</td>

              <td>{product.quantity}</td>

              <td>{product.price}</td>

              <td>{product.id}</td>

              <td>
                <div className={styles.actions}>
                  <button
                    className={
                      styles.editButton
                    }
                    onClick={() =>
                      editHandler(product)
                    }
                  >
                    ✏️
                  </button>

                  <button
                    className={
                      styles.deleteButton
                    }
                    onClick={() =>
                      deleteHandler(product)
                    }
                  >
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pagination}>
        <button>1</button>

        <button>2</button>

        <button>3</button>
      </div>
    </div>
  );
}

export default ProductsTable;