import { useState, useEffect } from "react";
import "./styles.css";
import JobForm from "./Components/JobForm"
import JobList from "./Components/JobList";

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const savedJobs = localStorage.getItem("jobs");
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs])

  function addJob(job) {
    setJobs([...jobs, job]);
  }

  function updateStatus(index) {
    const newJobs = [...jobs];

    if (newJobs[index].status === "Applied") {
      newJobs[index].status = "Interview";
    } else if (newJobs[index].status === "Interview") {
      newJobs[index].status = "Offer";
    } else {
      newJobs[index].status = "Rejected";
    }

    setJobs(newJobs);
  }

  return (
    <div className="app">
      <h1>Smart Job Application Tracker</h1>
      <JobForm onAddJob={addJob} />
      <p>Total jobs: {jobs.length}</p>
      <JobList jobs={jobs} onUpdateStatus={updateStatus} />
    </div>
  );
}

export default App;
