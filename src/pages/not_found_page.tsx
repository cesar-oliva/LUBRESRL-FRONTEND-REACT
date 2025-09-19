import { Link } from "react-router-dom";
import "@styles/not_found_style.css"; 
import Agro from "@assets/jpg/agro.jpg"

export default function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <h1 className="notfound-title">
          4
          <img
            src={Agro}
            alt="Agro"
            className="agro-img"
          />
          4
        </h1>
        <p className="notfound-message">
            <span>La página que intentas solicitar </span>
            <span>no está en el servidor (Error 404)</span>
        </p>
        <Link to="/" className="back-home">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}