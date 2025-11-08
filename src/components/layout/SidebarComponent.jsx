import React from "react";
import { Library, Plus, ArrowRight, Search, List } from "lucide-react";
import "../../styles/Sidebar.css";

const SidebarComponent = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {/* Logo de Spotify */}
        <div className="spotify-logo">
          <img
            src="/assets/logo_Spotify.png"
            alt="Spotify"
            className="logo-img"
          />
        </div>

        {/* Tu biblioteca header */}
        <div className="library-section">
          <div className="library-header">
            <div className="library-title">
              <Library size={24} className="library-icon" />
              <span>Tu biblioteca</span>
            </div>
            <div className="library-actions">
              <button className="action-btn">
                <Plus size={16} />
              </button>
              <button className="action-btn">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Filtros */}
          <div className="library-filters">
            <button className="filter-btn active">Playlists</button>
            <button className="filter-btn">Artistas</button>
            <button className="filter-btn">Álbumes</button>
          </div>

          {/* Barra de búsqueda y opciones */}
          <div className="library-controls">
            <button className="search-btn">
              <Search size={16} />
            </button>
            <div className="sort-options">
              <span>Recientes</span>
              <List size={16} />
            </div>
          </div>
        </div>

        {/* Lista de música */}
        <div className="music-list">
          <div className="music-item">
            <img
              src="/assets/playlist1.jpg"
              alt="+57"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">+57</div>
              <div className="music-subtitle">Sencillo • KAROL G</div>
            </div>
          </div>

          <div className="music-item">
            <img
              src="/assets/playlist2.jpg"
              alt="POLOS OPUESTOS"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">
                POLOS OPUESTOS REMIX (BLESSD VERSIO...
              </div>
              <div className="music-subtitle">Sencillo • Blessd</div>
            </div>
          </div>

          <div className="music-item">
            <img
              src="/assets/playlist3.jpg"
              alt="Maluma"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">Maluma</div>
              <div className="music-subtitle">Artista</div>
            </div>
          </div>

          <div className="music-item">
            <img
              src="/assets/playlist4.jpg"
              alt="HÁBLAME CLARO"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">HÁBLAME CLARO</div>
              <div className="music-subtitle">Sencillo • Yandel</div>
            </div>
          </div>

          <div className="music-item">
            <img
              src="/assets/playlist5.jpg"
              alt="SE ME OLVIDA"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">SE ME OLVIDA</div>
              <div className="music-subtitle">Sencillo • Maisak</div>
            </div>
          </div>

          <div className="music-item">
            <img
              src="/assets/playlist6.jpg"
              alt="Actividad 7"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">Actividad 7</div>
              <div className="music-subtitle">Playlist • Yonnyer Gutierrez</div>
            </div>
          </div>

          <div className="music-item">
            <img
              src="/assets/playlist7.jpg"
              alt="ESE VATO"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">ESE VATO</div>
              <div className="music-subtitle">Sencillo • DOMELIPA</div>
            </div>
          </div>

          <div className="music-item">
            <img
              src="/assets/playlist8.jpg"
              alt="Morat"
              className="music-cover"
            />
            <div className="music-info">
              <div className="music-title">Morat</div>
              <div className="music-subtitle">Artista</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarComponent;
