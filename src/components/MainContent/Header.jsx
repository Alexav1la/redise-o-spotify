import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Home,
  Bell,
  Download,
} from "lucide-react";
import "../../styles/Header.css";

const Header = () => {
  return (
    <header className="spotify-header">
      
      {/* Navegacion principal */}
      <div className="main-nav">
        <button className="nav-item active">
          <img src="/assets/home.png" alt="Home" className="nav-icon" />
        </button>
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="¿Qué quieres reproducir?"
            className="search-input"
          />
          <button className="explore-btn">
            <img
              src="/assets/explorar.png"
              alt="Explorar"
              className="explore-icon"
            />
          </button>
        </div>
      </div>

      {/* Acciones de usuario */}
      <div className="user-actions">
        <button className="premium-btn">Premium</button>
        <button className="install-btn">
          <Download size={16} />
          Instalar aplicación
        </button>
        <button className="notification-btn">
          <Bell size={16} />
        </button>
        <div className="profile-menu">
          <div className="profile-icon">
            <span>U</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
