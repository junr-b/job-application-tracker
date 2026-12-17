const applications = [
  {
    id: 1,
    companyName: "Google",
    track: "Software",
    role: "Graduate Software Engineer",
    link: "https://example.com/job",
    dateApplied: "2026-12-16",
    status: "Applied",
    followUpDate: "2026-12-23",
    notes: ""
  },
  {
    id: 2,
    companyName: "Facebook",
    track: "Software",
    role: "Graduate Software Engineer",
    link: "https://example.com/job",
    dateApplied: "2026-12-16",
    status: "Applied",
    followUpDate: "2026-12-23",
    notes: ""
  },
  {
    id: 3,
    companyName: "Amazon",
    track: "Software",
    role: "Graduate Software Engineer",
    link: "https://example.com/job",
    status: "Saved",
    followUpDate: "",
    notes: ""
  }
]

function ApplicationCard({ company, role, track, status, date}) {
  return <div>
    <ul>
      <li>Company: {company}</li>
      <li>Role: {role}</li>
      <li>Track: {track}</li>
      <li>Status: {status}</li>
      {date && <li>Date: {date}</li>}
    </ul>
  </div>

}

function App() {
  return (
    <div>
      {applications.map((application) => (
        <ApplicationCard key={application.id} company={application.companyName} role={application.role} track={application.track} status={application.status} date={application.dateApplied}/>
      ))}
    </div>
  )
}

export default App