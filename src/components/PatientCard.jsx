import React from "react";

function PatientCard({ patient, onView }) {
  return (
    <div className="patient-card">
      <h3>{patient.name}</h3>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Contact:</strong> {patient.contact}</p>
      <button className="btn" onClick={() => onView(patient)}>View Details</button>
    </div>
  );
}

export default PatientCard;