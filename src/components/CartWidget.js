import React from "react";

const CartWidget = () => {
  return (
    <div style={{ position: "relative", cursor: "pointer" }}>
      <i className="fas fa-shopping-cart me-2"></i>
      <span
        className="badge bg-danger rounded-pill"
        style={{ position: "absolute", top: "-10px", right: "-10px" }}
      >
        0
      </span>
    </div>
  );
};

export default CartWidget;
