import React from "react";
import "../../styles/Player.css";
import {
  Shuffle,
  SkipBack,
  Play,
  SkipForward,
  Repeat,
  Volume2,
  Mic,
  List,
  Monitor,
  Heart,
} from "lucide-react";

const Player = () => {
  return (
    <div className="spotify-player">
      {/* Izq. Info Cancion */}
      <div className="player-left">
        <img
          src="/assets/album-cover.jpg"
          alt="Album Cover"
          className="album-cover"
        />
        <div className="track-info">
          <p className="track-title">SENCILLEZ (REMIX)</p>
          <p className="track-artist">KAROL G, Blessed</p>
        </div>
        {/* Boton de corazon de me gusta */}
        <button className="like-button">
          <Heart size={16} className="heart-icon" />
        </button>
      </div>

      {/* Centro Controles de reproduccion */}
      <div className="player-center">
        <div className="playback-controls">
          <Shuffle size={20} className="control-icon" />
          <SkipBack size={20} className="control-icon" />
          <div className="play-pause-button">
            <Play size={24} fill="black" />
          </div>
          <SkipForward size={20} className="control-icon" />
          <Repeat size={20} className="control-icon" />
        </div>
        <div className="progress-bar-container">
          <span className="current-time">:0:45</span>
          <input type="range" min="0" max="100" className="progress-bar" />
          <span className="total-time">3:30</span>
        </div>
      </div>

      {/* Der. Controles de volumen y otros */}
      <div className="player-right">
        <Mic size={16} className="control-icon" />
        <List size={16} className="control-icon" />
        <Monitor size={16} className="control-icon" />

        {/* Control de volumen */}
        <div className="volume-control">
          <Volume2 size={16} className="control-icon" />
          <input type="range" min="0" max="100" className="volume-bar" />
        </div>
      </div>
    </div>
  );
};
export default Player;
