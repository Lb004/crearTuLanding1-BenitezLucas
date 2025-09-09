import React from "react";

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="container mt-4">
      <div className="bg-light p-5 rounded text-center">
        <h1 className="display-4 text-primary">
          ¡Bienvenido a nuestra tienda!
        </h1>
        <p className="lead fs-4 my-4">{greeting}</p>
        <div className="mt-4">
          <button className="btn btn-primary btn-lg me-3">Ver productos</button>
          <button className="btn btn-outline-primary btn-lg">Ofertas</button>
        </div>
      </div>
    </div>
  );
};

export default ItemListContainer;
