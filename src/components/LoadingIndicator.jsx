import React from "react";

const LoadingIndicator = () => {
  return (
    <div className="loading-indicator" aria-label="Loading">
      <span className="loading-indicator__spinner" />
      <span className="loading-indicator__text">Loading...</span>
    </div>
  );
};

export default LoadingIndicator;
