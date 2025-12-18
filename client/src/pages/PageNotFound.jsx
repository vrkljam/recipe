import React from "react";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <>
      <div className="container">
        <div className="d-flex justify-content-center align-items-center flex-direction-col">
          <h1>404</h1>
          <h2>Oops! Page not found</h2>
          <Link to="/" className="pnf-btn">
            Go Back
          </Link>
        </div>
      </div>
    </>
  );
};

export default PageNotFound;
