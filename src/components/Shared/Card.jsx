import React from "react";
import "../../styles/Card.css";

const Card = ({ title, description, image, bgColor }) => {
  const handleImageError = (e) => {
    // Si la imagen no se carga, usar una imagen placeholder
    e.target.src =
      "https://via.placeholder.com/150x150/333333/ffffff?text=" +
      encodeURIComponent(title.charAt(0));
  };

  return (
    // Aplicamos color de fondo dinámico
    <div className="card-popular-stations" style={{ backgroundColor: bgColor }}>
      <div className="card-image">
        <span className="card-label">RADIO</span>
        <img src={image} alt={title} onError={handleImageError} />
        <div className="play-button-container">
          <button className="play-button">▶</button>
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-info">
          <p className="card-title">{title}</p>
          <p className="card-description">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
