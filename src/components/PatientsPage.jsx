import React, { useState, useEffect } from "react";
import PatientCard from "./PatientCard";
import PatientModal from "./PatientModal";
import AddPatientForm from "./AddPatientForm";

function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/mockPatients.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch patients");
        }
        return res.json();
      })
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addPatient = (newPatient) => {
    setPatients([...patients, newPatient]);
  };

  return (
    <div className="patients">
      <h2>Patients Dashboard</h2>
      <input
        type="text"
        className="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <AddPatientForm onAdd={addPatient} />

      {loading && <p>Loading patients...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {filteredPatients.map((p) => (
            <PatientCard key={p.id} patient={p} onView={setSelectedPatient} />
          ))}
        </div>
      )}

      <PatientModal
        patient={selectedPatient}
        onClose={() => setSelectedPatient(null)}
      />
    </div>
  );
}

export default PatientsPage;
