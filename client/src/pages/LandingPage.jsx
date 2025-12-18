import React from "react";

const LandingPage = () => {
  const images = [
    "/recipe1.jpg",
    "/recipe2.jpg",
    "/recipe3.jpg",
    "/recipe4.jpg",
  ];

  const randomImg = images[Math.floor(Math.random() * images.length)];

  return (
    <>
      <h1 style={{ color: "white", textShadow: "2px 2px 4px rgba(0,0,0,0.7)" }}>
        Welcome to Whatcha' Got Cooking?
      </h1>
      <img
        src={randomImg}
        alt="Food prep"
        className="landing-page"
        style={{ width: "100%" }}
      />
    </>
  );
};

export default LandingPage;
