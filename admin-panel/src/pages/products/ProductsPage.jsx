import { useState } from "react";

import Sidebar from "../../components/layout/Sidebar";

import ProductsTable from "../../components/modules/products/ProductsTable";

import DeleteModal from "../../components/modules/products/DeleteModal";

import EditModal from "../../components/modules/products/EditModal";

import AddModal from "../../components/modules/products/AddModal";

function ProductsPage() {
  const [products, setProducts] = useState([
    {
      id: "PRD-10231",
      title: "MacBook Pro M3",
      quantity: 12,
      price: "$2400",
    },

    {
      id: "PRD-10232",
      title: "iPhone 15 Pro",
      quantity: 18,
      price: "$1400",
    },

    {
      id: "PRD-10233",
      title: "AirPods Pro",
      quantity: 30,
      price: "$350",
    },
  ]);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  return (
    <>
      <div
        style={{
          display: "flex",
          direction: "rtl",
          background: "#f4f7fb",
          minHeight: "100vh",
          padding: "24px",
          gap: "24px",
        }}
      >
        <Sidebar />

        <div style={{ flex: 1 }}>
          <ProductsTable
            products={products}
            setShowDeleteModal={
              setShowDeleteModal
            }
            setShowEditModal={
              setShowEditModal
            }
            setShowAddModal={
              setShowAddModal
            }
            setSelectedProduct={
              setSelectedProduct
            }
          />
        </div>
      </div>

      {showDeleteModal && (
        <DeleteModal
          products={products}
          setProducts={setProducts}
          setShowDeleteModal={
            setShowDeleteModal
          }
          selectedProduct={selectedProduct}
        />
      )}

      {showEditModal && (
        <EditModal
          products={products}
          setProducts={setProducts}
          setShowEditModal={
            setShowEditModal
          }
          selectedProduct={selectedProduct}
        />
      )}

      {showAddModal && (
        <AddModal
          products={products}
          setProducts={setProducts}
          setShowAddModal={
            setShowAddModal
          }
        />
      )}
    </>
  );
}

export default ProductsPage;