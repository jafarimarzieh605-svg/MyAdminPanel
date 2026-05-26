import { useEffect, useState } from "react";

import styles from "./EditModal.module.css";

function EditModal({
  products,
  setProducts,
  setShowEditModal,
  selectedProduct,
}) {
  const [title, setTitle] = useState("");

  const [quantity, setQuantity] =
    useState("");

  const [price, setPrice] = useState("");

  useEffect(() => {
    if (selectedProduct) {
      setTitle(selectedProduct.title);

      setQuantity(selectedProduct.quantity);

      setPrice(selectedProduct.price);
    }
  }, [selectedProduct]);

  const editHandler = (e) => {
    e.preventDefault();

    const updatedProducts =
      products.map((product) => {
        if (
          product.id ===
          selectedProduct.id
        ) {
          return {
            ...product,

            title,

            quantity,

            price,
          };
        }

        return product;
      });

    setProducts(updatedProducts);

    setShowEditModal(false);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>
          ویرایش محصول
        </h2>

        <form
          className={styles.form}
          onSubmit={editHandler}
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
              className={styles.editButton}
            >
              ذخیره تغییرات
            </button>

            <button
              type="button"
              className={styles.cancelButton}
              onClick={() =>
                setShowEditModal(false)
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

export default EditModal;