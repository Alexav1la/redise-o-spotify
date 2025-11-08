import Card from "../Shared/Card";
import React, { useState } from "react";
import Header from "./Header";
import Tabs from "./Tabs";

const ContenArea = () => {
  const [activeTab, setActiveTab] = useState("Todo");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div>
      <Header />
      <Tabs activeTab={activeTab} onTabChange={handleTabChange} />
      <section className="popular-stations-section">
        <h2>Estaciones populares</h2>
        <div className="card-grid">
          {/* Usamos un grid para que las tarjetas se organicen automáticamente */}
          <Card
            title="Don Omar"
            description="Con Tego Calderon, Zion, R.K.M & Ken-Y y más"
            image="/assets/don-omar.jpg" // Asegúrate de tener las imágenes en assets
            bgColor="#94f1c6ff" // Lila oscuro
          />


          <Card
            title="Bad Bunny"
            description="Con Arcángel, Karol G, Quevedo y más"
            image="/assets/bad-bunny.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="Juan Luis Guerra y 4.40"
            description="Con Proyecto Uno, Wilfrido Vargas, GLG y más"
            image="/assets/juan-luis-guerra.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="KAROL G"
            description="Con Feid, Manuel Turizo, Bad Bunny y más"
            image="/assets/karol-g.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="Grupo Niche"
            description="Con Frankie Ruiz, Rey Ruiz, Victor Manuelle y más"
            image="/assets/grupo-niche.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="Feid"
            description="Con Quevedo, J Balvin, Maluma y más"
            image="/assets/feid.jpg"
            bgColor="#6200ea" // Morado
          />
        </div>

        
        <h2>Álbumes sencillos y populares</h2>
        <div className="card-grid">
          {/* Usamos un grid para que las tarjetas se organicen automáticamente */}
          <Card
            title="Romeo Santos"
            description="El Rey de la Bachata"
            image="/assets/romeo-santos.jpg"
            bgColor="#8e24aa"
          />
          <Card
            title="Bad Bunny"
            description="Con Arcángel, Karol G, Quevedo y más"
            image="/assets/bad-bunny-album.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="Juan Luis Guerra y 4.40"
            description="Con Proyecto Uno, Wilfrido Vargas, GLG y más"
            image="/assets/KarolG-album.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="KAROL G"
            description="Con Feid, Manuel Turizo, Bad Bunny y más"
            image="/assets/Bad-Bunny-album-2.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="Grupo Niche"
            description="Con Frankie Ruiz, Rey Ruiz, Victor Manuelle y más"
            image="/assets/raw-alejandro.jpg"
            bgColor="#6200ea" // Morado
          />
          <Card
            title="Feid"
            description="Con Quevedo, J Balvin, Maluma y más"
            image="/assets/quevedo.jpg"
            bgColor="#6200ea" // Morado
          />
        </div>
      </section>
    </div>
  );
};

export default ContenArea;
