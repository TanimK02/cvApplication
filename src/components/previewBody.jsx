
export default function Preview({ contactState, workEstate, educationEstate }) {

    return (
        <>
            <section>
                <h2 className="previewH2 name">{contactState.name ? contactState.name : ""}</h2>
                <div className="previewLDiv">
                    <p>{contactState.phone ? "Phone Number:" + contactState.phone : ""}</p>
                    <p>{contactState.email ? "Email:" + contactState.email : ""}</p>
                </div>
                <div className="previewLine"></div>
            </section>
            <section>
                {educationEstate[0].school ? <h2 className="previewH2">Education Experience</h2> : ""}
                {
                    educationEstate.map((item) =>
                        item.school ?
                            <div className="previewLDiv" key={item.id}>
                                <h3>{item.school}, {item.degree}</h3>
                                <p>{item.start} - {item.end}</p>
                            </div> : ""
                    )}
                {educationEstate[0].school ? <div className="previewLine"></div> : ""}

            </section>
            <section>
                {workEstate[0].jobTitle ? <h2 className="previewH2">Work Experience</h2> : ""}
                {
                    workEstate.map((item) =>
                        item.jobTitle ?
                            <div className="previewLDiv" key={item.id}>
                                <h3>{item.jobTitle}, {item.company}</h3>
                                <p>{item.start} - {item.end}</p>
                                <p>{item.responsibilities}</p>
                            </div> : ""
                    )}
            </section>
        </>
    )
}