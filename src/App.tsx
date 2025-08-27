import React from "react";
import SuppliersPage from "./components/suppliers/SuppliersPage"; 


const suppliers = []
  

function App() {
  return (
    <div className="container mt-4">
      <SuppliersPage suppliers={suppliers} />
    </div>
  );
}

export default App;