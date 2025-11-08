import React from "react";
import SidebarComponent from "./SidebarComponent.jsx";
import Player from "./Player.jsx";
import ContenArea from "../MainContent/ContenArea.jsx";
import "../../styles/Dashboard.css";

const Dashboard = () => {
  return (
    <div className="spotify-dashboard">
      <SidebarComponent />
      <main className="main-area">
        <ContenArea />
      </main>
      <Player />
    </div>
  );
};

export default Dashboard;
