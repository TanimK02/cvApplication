

export default function Header({ preview, setPreview, contactState, workEstate, educationEstate }) {

    const changeFunc = () => {
        if (!preview) {
            const allFieldsFilled = contactState.name &&
                workEstate.every(item =>
                    item.company &&
                    item.jobTitle &&
                    item.start &&
                    item.end &&
                    item.responsibilities
                ) &&
                educationEstate.every(item =>
                    item.school &&
                    item.degree &&
                    item.start &&
                    item.end
                )
            console.log(allFieldsFilled)
            if (!allFieldsFilled) {
                alert("Fill all fields to submit and preview CV.")
                return
            }
        }

        if (!preview) {
            document.documentElement.style.backgroundColor = "white";
        }
        else {
            document.documentElement.style.backgroundColor = "#242424"
        }
        setPreview(!preview)
    }
    return (
        <>
            <div className={preview ? "fixedHeader previewHeader" : "fixedHeader"}>
                <h1>CV Maker</h1>
                <div>
                    <button onClick={changeFunc}>{preview ? "Edit" : "Submit"}</button>
                </div>
            </div>
        </>
    )
}