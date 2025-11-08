import React from "react";
import SidebarItem from "../Shared/SidebarItem.jsx";
import "../../styles/Sidebar.css";
import {Home, Search, Library, Plus} from 'lucide-react';

const Sidebar = () => {
  return (
    <nav className="spotify-sidebar">
        {/*Navegacion pricipal*/}
        <div className="nav-block">
            <SidebarItem icon={Home} label="Inicio" isActive={true} />
            <SidebarItem icon={Search} label="Buscar" />
            <SidebarItem icon={Library} label="Tu biblioteca" />
        </div>

        {/*Tu biblioteca*/}
        <div className="library-block">
            <div className="library-header">
                <p className="library-title">Tu biblioteca</p>
                <div className="library-actions">
                    <button><Plus size={20} /></button>
                </div>
            </div>

            {/*filtros*/}
            <div className="library-filters">
                <button className="filter-tab active">Playlists</button>
                <button className="filter-tab">Artistas</button>
                <button className="filter-tab">Albums</button>
            </div>

            {/*Lista de elementos de la biblioteca*/}
            <div className="library-list">
                <div className="library-item">
                    <img src="/assets/maluma.jpg" alt="maluma" className="playlist-image" />
                    <div className="playlist-info">
                        <p className="playlist-title">Maluma</p>
                        <p className="playlist-description">Artista</p>
                    </div>
                </div>
                {/*elementos de la biblioteca*/}
            </div>
        </div>
    </nav>
    );
};

export default Sidebar;
