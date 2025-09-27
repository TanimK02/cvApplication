

export default function Contact({ contactState, setContactState }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setContactState((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    return (<>
        <div className="line"></div>
        <div className="h2Div">
            <h2>Contact Information</h2>
        </div>
        <div className="listDiv"><div>
            <div>
                <label htmlFor="name">Name:</label> <input required name="name" id="name" onChange={handleChange} value={contactState ? contactState.name : ""}></input>
                <label htmlFor="email">Email:</label><input name="email" id="email" onChange={handleChange} value={contactState ? contactState.email : ""}></input>
            </div>
            <div>
                <label htmlFor="phone">Phone Number:</label> <input name="phone" id="phone" onChange={handleChange} value={contactState ? contactState.phone : ""}></input>
            </div>
        </div>
        </div>
        <div className="line"></div>
    </>)
}