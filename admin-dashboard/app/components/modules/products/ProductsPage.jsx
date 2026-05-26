"use client";

import { useState } from "react";
import ProductsTable from "./ProductsTable";

export default function ProductsPage() {
  const [products, setProducts] = useState([
    { id: 1, title: "MacBook Pro M3", quantity: 12, price: 2500 },
    { id: 2, title: "iPhone 15 Pro", quantity: 20, price: 1200 },
    { id: 3, title: "Samsung S24 Ultra", quantity: 18, price: 1100 },
    { id: 4, title: "Sony Headphones WH-1000XM5", quantity: 30, price: 350 },
    { id: 5, title: "iPad Air", quantity: 15, price: 800 },
    { id: 6, title: "Apple Watch Series 9", quantity: 25, price: 500 },
  ]);

  return (
    <div style={{ padding: 24 }}>
      <ProductsTable
        products={products}
        setProducts={setProducts}
      />
    </div>
  );
}