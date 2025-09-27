import Contact from "./contact";
import Work from "./work";
import Education from "./education";

export default function Editor({ contactState, setContactState, workEstate, setworkEstate, educationEstate, seteducationEstate }) {



    return (<>
        <Contact contactState={contactState} setContactState={setContactState}></Contact>
        <Education educationEstate={educationEstate} seteducationEstate={seteducationEstate}></Education>
        <Work workEstate={workEstate} setworkEstate={setworkEstate}></Work>
    </>)
}

