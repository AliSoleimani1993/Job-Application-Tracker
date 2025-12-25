function JobList({ jobs }) {
    return (
        <ul>
            {jobs.map((job,index) =>(
                <li key={index}>
                    {job.company} - {job.title} ({job.status})
                </li>

            ))}
        </ul>
    );
}

export default JobList;