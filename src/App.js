import React from "react";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";

// Bootstrap CSS
const bootstrapCDN = `
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
`;

function App() {
  return (
    <div>
      {/* Insertamos los estilos CDN */}
      <div dangerouslySetInnerHTML={{ __html: bootstrapCDN }} />

      <NavBar />
      <ItemListContainer greeting="Descubre nuestra amplia gama de productos con los mejores precios del mercado." />

      {/* Bootstrap JS */}
      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
    </div>
  );
}

export default App;
