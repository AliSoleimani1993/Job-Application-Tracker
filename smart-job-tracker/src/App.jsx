import { useState } from 'react';
import './styles.css';
import JobForm from './Components/JobForm';


function App() {
  const [jobs, setJobs] = useState([]);

  function addJob(job) {
    setJobs([...jobs, job]);
  }
 

  return (
    <div>
      <h1>Smart Job Application Tracker</h1>
      <JobForm onAddJob={addJob}/>
      <p>Total jobs: {jobs.length}</p>
    </div>
  )
}

export default App;