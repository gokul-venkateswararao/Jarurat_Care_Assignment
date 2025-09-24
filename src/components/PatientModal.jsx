import React from "react";

function PatientModal({ patient, onClose }) {
  if (!patient) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{patient.name}</h2>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Contact:</strong> {patient.contact}</p>
        <p><strong>Address:</strong> {patient.address || "N/A"}</p>
        <button className="btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default PatientModal;