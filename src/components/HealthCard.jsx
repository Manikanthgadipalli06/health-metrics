import React from "react";
import "./HealthCard.css";

function HealthCard({ title, value }) {
  return (
    <div className="health-card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

export default HealthCard;
