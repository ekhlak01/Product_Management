import React from "react";

const Button = ({ text, onClick, color = "primary", icon }) => {
  return (
    <button
      onClick={onClick}
      className={`btn btn-${color} btn-sm mx-1 px-3 d-flex align-items-center justify-content-center gap-1`}
      style={{ borderRadius: "20px", transition: "0.3s" }}
    >
      {icon && <i className={`bi bi-${icon}`}></i>}
      {text}
    </button>
  );
};

export default Button;
