import { useState, useEffect } from "react";
import "./styles.css";
import JobForm from "./Components/JobForm";
import JobList from "./Components/JobList";
import FilterBar from "./Components/FilterBar";

function App() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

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

  const filteredJobs = 
  filter === "All"
  ? jobs
  : jobs.filter((job) => job.status === filter);

  return (
     <div className="app">
      <h1>Smart Job Application Tracker</h1>
      <JobForm onAddJob={addJob} />
      <FilterBar currentFilter={filter} onChangeFilter={setFilter} />
      <p>Total jobs: {filteredJobs.length}</p>
      <JobList jobs={filteredJobs} onUpdateStatus={updateStatus} />
    </div>
  );
}

export default App;
