import styles from "./DeleteModal.module.css";

function DeleteModal({
  setShowDeleteModal,
  selectedProduct,
}) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.iconBox}>
          <div className={styles.iconBackground}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>

        <h2 className={styles.title}>
          آیا از حذف این محصول مطمئنید؟
        </h2>

        <p className={styles.productName}>
          {selectedProduct?.title}
        </p>

        <div className={styles.buttons}>
          <button className={styles.deleteButton}>
            حذف
          </button>

          <button
            className={styles.cancelButton}
            onClick={() =>
              setShowDeleteModal(false)
            }
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;