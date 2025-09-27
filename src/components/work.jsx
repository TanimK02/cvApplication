export default function Work({ workEstate, setworkEstate }) {
    const handleChange = (e, index) => {
        const { name, value } = e.target;
        setworkEstate((prev) =>
            prev.map((item, i) =>
                i === index
                    ? { ...item, [name]: value }
                    : item
            )
        );
    }
    const add = () => {
        setworkEstate((prev) => [...prev, {
            id: prev.length >= 1 ? prev[prev.length - 1].id + 1 : 0,
            company: "",
            jobTitle: "",
            start: "",
            end: "",
            responsibilities: ""
        }]
        );
    }
    const remove = (indexToRemove) => {
        setworkEstate(prev => prev.filter((_, i) => i !== indexToRemove));
    };
    return (<>
        <div className="line"></div>
        <div className="h2Div">
            <h2>Work Experience</h2>
            <button className="add" onClick={add}>Add</button>
        </div>
        <div>
            {workEstate.map((item, index) =>
                <div className="listDiv" key={item.id}>
                    <div>
                        <div>
                            <label htmlFor="company">Company Name:</label> <input required name="company" id="company" onChange={(e) => handleChange(e, index)} value={item.company}></input>
                            <label htmlFor="jobTitle">Job Title:</label><input required name="jobTitle" id="jobTitle" onChange={(e) => handleChange(e, index)} value={item.jobTitle}></input>
                        </div>
                        <div>
                            <label htmlFor="start">Job Timeline:</label> <input required name="start" id="start" onChange={(e) => handleChange(e, index)} value={item.start}></input>
                            <span> - </span>
                            <input required name="end" id="end" onChange={(e) => handleChange(e, index)} value={item.end}></input>
                        </div><div className="jobRdiv">
                            <label htmlFor="responsibilities">Job Responsibilities:</label> <textarea className="jobR" required name="responsibilities" id="responsibilities" onChange={(e) => handleChange(e, index)} value={item.responsibilities}></textarea>
                        </div>

                    </div>
                    <button className="remove" onClick={() => remove(index)}>Delete</button>
                </div>
            )
            }
        </div>
        <div className="line"></div>
    </>)
}