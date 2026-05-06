import { useState } from "react";
import API from "../services/api";

function AddRequest() {
  const [form, setForm] = useState({
    requestId: "",
    requesterName: "",
    contact: "",
    location: "",
    disasterType: "",
    resourceType: "",
    peopleAffected: "",
    severity: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = {
        ...form,
        peopleAffected: Number(form.peopleAffected),
        severity: Number(form.severity),
      };

      await API.post("/", data);

      setMessage("Request added successfully.");

      setForm({
        requestId: "",
        requesterName: "",
        contact: "",
        location: "",
        disasterType: "",
        resourceType: "",
        peopleAffected: "",
        severity: "",
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding request.");
    }
  };

  return (
    <div className="card">
      <div className="title">Add Relief Request</div>
      <div className="subtitle">Enter disaster request details clearly.</div>

      {message && <div className="message-box">{message}</div>}

      <form onSubmit={handleSubmit} className="form-grid">
        <input name="requestId" placeholder="Request ID" value={form.requestId} onChange={handleChange} required />
        <input name="requesterName" placeholder="Requester Name" value={form.requesterName} onChange={handleChange} required />
        <input name="contact" placeholder="Contact Number" value={form.contact} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
        <input name="disasterType" placeholder="Disaster Type" value={form.disasterType} onChange={handleChange} required />
        <input name="resourceType" placeholder="Resource Type" value={form.resourceType} onChange={handleChange} required />
        <input name="peopleAffected" type="number" placeholder="People Affected" value={form.peopleAffected} onChange={handleChange} required />
        <input name="severity" type="number" placeholder="Severity (1-5)" value={form.severity} onChange={handleChange} required />

        <button type="submit" className="submit-btn">
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default AddRequest;