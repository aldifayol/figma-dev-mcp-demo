import React from "react";
import backgroundImage from "../assets/background-image.png";
import "./DesktopLayout.css";

const DesktopLayout: React.FC = () => {
  return (
    <div className="desktop-layout">
      {/* Background Image */}
      <div className="background-image-container">
        <img src={backgroundImage} alt="Background" className="background-image" />
      </div>

      {/* Lines */}
      <div className="lines-container">
        <div className="line line-1"></div>
        <div className="line line-2"></div>
        <div className="line line-3"></div>
      </div>
    </div>
  );
};

export default DesktopLayout;
