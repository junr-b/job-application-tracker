import { useState } from "react";

function App() {
  const [applications, setApplications] = useState([]);
  const [companyName, setCompanyName] = useState("");
  const [track, setTrack] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Saved");

  function handleSubmit(e) {
    e.preventDefault();

    const newApplication = {
      id: crypto.randomUUID(),
      companyName: companyName,
      track: track,
      role: role,
      status: status
    };

    setApplications([...applications, newApplication]);

    setCompanyName("");
    setTrack("");
    setRole("");
    setStatus("Saved");
  }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          required
        />

        <select
          value={track}
          onChange={(e) => setTrack(e.target.value)}
          required
        >
          <option value="">Select a track</option>
          <option value="Software">Software</option>
          <option value="Data/AI">Data/AI</option>
          <option value="Consulting">Consulting</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        >
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
          <option value="No Reply">No Reply</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>

        <button type="submit">Add</button>
      </form>

      {applications.map((app) => (
        <p key={app.id}>Company Name: {app.companyName}, Track: {app.track}, Role: {app.role}, Status: {app.status}</p>
      ))}
    </div>
  );
}

export default App;