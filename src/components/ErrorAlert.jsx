import React from "react";
import PropTypes from "prop-types";

const ErrorAlert = ({ message }) => {
  if (!message) return null;

  return <div className="error-alert">{message}</div>;
};

ErrorAlert.propTypes = {
  message: PropTypes.string
};

export default ErrorAlert;
