// {
//             id: 0,
//             school: "",
//             start: "",
//             end: "",
//             degree: "",

//         }


export default function Education({ educationEstate, seteducationEstate }) {
    const handleChange = (e, index) => {
        const { name, value } = e.target;
        seteducationEstate((prev) =>
            prev.map((item, i) =>
                i === index
                    ? { ...item, [name]: value }
                    : item
            )
        );
    }
    const add = () => {
        seteducationEstate((prev) => [...prev, {
            id: prev.length >= 1 ? prev[prev.length - 1].id + 1 : 0,
            school: "",
            start: "",
            end: "",
            degree: ""
        }]
        );
    }
    const remove = (indexToRemove) => {
        seteducationEstate(prev => prev.filter((_, i) => i !== indexToRemove));
    };
    return (<>
        <div className="h2Div">
            <h2>Educational Experience</h2>
            <button className="add" onClick={add}>Add</button>
        </div>
        <div>
            {educationEstate.map((item, index) =>
                <div className="listDiv" key={item.id}>
                    <div>
                        <div>
                            <label htmlFor="school">School Name:</label> <input required name="school" id="school" onChange={(e) => handleChange(e, index)} value={item.school}></input>
                            <label htmlFor="start">Date of Study:</label> <input required name="start" id="start" onChange={(e) => handleChange(e, index)} value={item.start}></input>
                            <span> - </span>
                            <input required name="end" id="end" onChange={(e) => handleChange(e, index)} value={item.end}></input>
                        </div>
                        <div>
                            <label htmlFor="degree">Degree/Certificate:</label><input required name="degree" id="degree" onChange={(e) => handleChange(e, index)} value={item.degree}></input>
                        </div>
                    </div>
                    <button className="remove" onClick={() => remove(index)}>Delete</button>
                </div>
            )
            }
        </div>
    </>)
}