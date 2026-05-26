import { useState } from "react";

import styles from "./AddModal.module.css";

function AddModal({
  products,
  setProducts,
  setShowAddModal,
}) {
  const [title, setTitle] = useState("");

  const [quantity, setQuantity] =
    useState("");

  const [price, setPrice] = useState("");

  const addProductHandler = (e) => {
    e.preventDefault();

    if (!title || !quantity || !price)
      return;

    const newProduct = {
      id:
        "PRD-" +
        Math.floor(
          Math.random() * 100000
        ),

      title,

      quantity,

      price,
    };

    setProducts([
      ...products,
      newProduct,
    ]);

    setTitle("");

    setQuantity("");

    setPrice("");

    setShowAddModal(false);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>
          افزودن محصول جدید
        </h2>

        <form
          className={styles.form}
          onSubmit={addProductHandler}
        >
          <input
            type="text"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            placeholder="نام کالا"
          />

          <input
            type="text"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value)
            }
            placeholder="موجودی"
          />

          <input
            type="text"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            placeholder="قیمت"
          />

          <div className={styles.buttons}>
            <button
              type="submit"
              className={styles.addButton}
            >
              افزودن محصول
            </button>

            <button
              type="button"
              className={styles.cancelButton}
              onClick={() =>
                setShowAddModal(false)
              }
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddModal;