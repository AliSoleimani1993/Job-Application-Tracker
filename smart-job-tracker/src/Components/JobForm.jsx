import { useState } from 'react';

function JobForm() {
    const [company, setCompany] = useState("");
    const [title, setTitle] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        console.log(company, title);
    }
 

    return (
        <form onSubmit={handleSubmit}>
            <input type="text"
             placeholder="Company name"
             value={company}
             onChange={(e) => setCompany(e.target.value)}
             />

            <input type="text"
             placeholder="Job title"
             value={(e) => setTitle(e.target.value)}
              />

              
            <button>Add Job</button>

        </form>
    )
}

export default JobForm;