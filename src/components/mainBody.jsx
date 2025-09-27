import { useState } from "react";
import Editor from "./editorBody";
import Header from "./header";
import Preview from "./previewBody";

export default function MainBody() {
    const [preview, setPreview] = useState(false);
    const [contactState, setContactState] = useState({
        name: "",
        email: "",
        phone: ""
    });
    const [workEstate, setworkEstate] = useState([
        {
            id: 0,
            company: "",
            jobTitle: "",
            start: "",
            end: "",
            responsibilities: ""
        }
    ]);
    const [educationEstate, seteducationEstate] = useState([
        {
            id: 0,
            school: "",
            start: "",
            end: "",
            degree: "",

        }

    ]);

    return (
        <><div className="mainBody">

            <Header preview={preview} setPreview={setPreview} contactState={contactState} workEstate={workEstate} educationEstate={educationEstate}></Header>
            {
                preview ? <Preview contactState={contactState} educationEstate={educationEstate} workEstate={workEstate}></Preview> :
                    <Editor contactState={contactState} setContactState={setContactState} workEstate={workEstate} setworkEstate={setworkEstate} educationEstate={educationEstate} seteducationEstate={seteducationEstate}></Editor>
            }
        </div>
        </>
    )


}