
import React, { useState } from "react";

function ProfileCard({ name, bio, image,pho_No,country}) {
  
  const [showBio, setShowBio] = useState(false);

 
  const toggleBio = () => setShowBio(!showBio);

  return (
    <div className="profile-card">
      <img src={image} alt="Profile" className="profile-image" />
      <h2>{name}</h2>
 
      <button onClick={toggleBio}>
        {showBio ? "Hide Bio" : "Show Bio"}
      </button>

      {showBio && <p className="bio">bio: {bio}</p>}

    
      <div className="debug">
        <p> name: {name}</p>
        <p> country: {country}</p>
        <h3>Number:{pho_No}</h3>

      </div>

     
    </div>
  );
}

export default ProfileCard;
