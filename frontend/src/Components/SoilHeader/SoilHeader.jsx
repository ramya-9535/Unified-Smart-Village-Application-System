import React, { useState } from "react";
import "./SoilHeader.css";
import soilRec from "../../assets/soilRec.jpg";
import PostWorkModal from "../PostWorkModal/PostWorkModal";

const HubHeader = () => {
  


  return (
    <div className="header" style={{ backgroundImage: `url(${soilRec})` }}>
      <div className="header-contents">
        <h2>Welcome to a pact built on innovation</h2>
        <p>
          Harnessing advanced analytics to decode your soil’s potential and guide the perfect crop choices.
        </p>
       
      </div>

     
    </div>
  );
};

export default HubHeader;
