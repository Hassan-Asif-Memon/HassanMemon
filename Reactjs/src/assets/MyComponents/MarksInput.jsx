import { useState } from "react"

function MarksInput(){
    const [marks,setmarks]=useState=("")
    return(
        <>
        <input type="number"
        value={marks} 
        placeholder="Enter Your Marks"
        onChange={(e)=>setmarks(e.target.value)}
        />
        <h2>Entered Marks : {marks}</h2>
        </>
    )
}
export default MarksInput
// import React, { useState } from "react";

// function MarksInput() {
//   const [marks, setMarks] = useState("");

//   const handleChange = (e) => {
//     setMarks(e.target.value);
//   };

//   return (
//     <div>
//       <h2>Enter Marks</h2>
//       <input
//         type="number"
//         value={marks}
//         onChange={handleChange}
//         placeholder="Enter your marks"
//       />

//       <h3>Entered Marks: {marks}</h3>
//     </div>
//   );
// }

// export default MarksInput;