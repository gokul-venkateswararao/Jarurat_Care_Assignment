import React, { useState } from "react";

function AddPatientForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", age: "", contact: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.contact) return;
    onAdd({ id: Date.now(), ...form });
    alert("Patient has been added Successfully!")
    setForm({ name: "", age: "", contact: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text" name="name" value={form.name}
        placeholder="Name" onChange={handleChange}
      />
      <input
        type="number" name="age" value={form.age}
        placeholder="Age" onChange={handleChange}
      />
      <input
        type="text" name="contact" value={form.contact}
        placeholder="Contact" onChange={handleChange}
      />
      <button type="submit" className="btn">Add Patient</button>
    </form>
  );
}

export default AddPatientForm;