function JobList({ jobs, onUpdateStatus }) {
    return (
        <ul>
            {jobs.map((job,index) =>(
                <li className= {`job ${job.status.toLowerCase()}`} key={index}>
                    {job.company} - {job.title} ({job.status})
                    <button onClick={() => onUpdateStatus(index)}>
                        Next Status 
                        </button>
                </li>
            ))}
        </ul>
    );
}

export default JobList;