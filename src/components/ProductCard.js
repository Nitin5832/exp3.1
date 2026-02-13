import React from "react";
import "./ProductCard.css";

function ProductCard({ name, price, image, inStock }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2 className="product-name">{name}</h2>
      <p className="product-price">₹{price}</p>
      <p className={`product-stock ${inStock ? "available" : "unavailable"}`}>
        {inStock ? "In Stock ✅" : "Out of Stock ❌"}
      </p>
    </div>
  );
}

export default ProductCard;