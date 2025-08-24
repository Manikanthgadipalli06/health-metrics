import React from "react";
import HealthCard from "../components/HealthCard";
import "../components/HealthCard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Health Metrics Dashboard</h2>
      <div className="cards">
        <HealthCard title="Heart Rate" value="78 bpm" />
        <HealthCard title="Blood Pressure" value="120/80 mmHg" />
        <HealthCard title="Glucose Level" value="95 mg/dL" />
        <HealthCard title="Oxygen Level" value="98%" />
      </div>
    </div>
  );
}

export default Dashboard;
