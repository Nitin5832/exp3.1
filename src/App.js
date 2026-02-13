import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      <ProductCard
        name="Wireless Mouse"
        price={799}
        image="https://via.placeholder.com/200"
        inStock={true}
      />
      <ProductCard
        name="Mechanical Keyboard"
        price={2499}
        image="https://via.placeholder.com/200"
        inStock={false}
      />
    </div>
  );
}

export default App;