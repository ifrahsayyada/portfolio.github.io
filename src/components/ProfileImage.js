import React from "react";
import profilePic from "../assets/profile.jpg"; // Ensure the path exists

const ProfileImage = () => {
  return (
    <div className="about-img-container">
      <img
        src={profilePic}
        alt="Profile"
        className="about-img"
      />
    </div>
  );
};

export default ProfileImage;
