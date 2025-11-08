import React from "react";

const SidebarItem = ({ icon, label, isActive = false }) => {
  const renderIcon = () => {
    if (icon && icon.includes(".png")) {
      return <img src={icon} alt={label} className="sidebar-icon-img" />;
    }
    return <span className="sidebar-icon">{icon}</span>;
  };

  return (
    <div className={`sidebar-item ${isActive ? "active" : ""}`}>
      {renderIcon()}
      <span className="sidebar-label">{label}</span>
    </div>
  );
};

export default SidebarItem;
