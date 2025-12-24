import { useState } from 'react';
import './styles.css';
import JobForm from './Components/JobForm';
function App() {
  const [jobs, setJobs] = useState([]);
 

  return (
    <div>
      <h1>Smart Job Application Tracker</h1>
      <JobForm />
      <p>Total jobs: {jobs.length}</p>
    </div>
  )
}

export default App;