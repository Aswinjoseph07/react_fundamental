// function Student() {
//     return (
//         <div>
//             <h2>Student Details</h2>
//             <p>Name: Aswin</p>
//             <p>Department: CSE</p>
//             <p>Year: Final Year</p>
//         </div>
//     );
// }

// function Student(props) {
//     return <h2>Student Name: {props.name}</h2>;
// }

import { useState } from "react";

function Student() {

    const [student, setStudent] = useState({
        name: "Aswin",
        age: 21
    });

    function updateAge() {
        setStudent({
            ...student,
            age: 22
        });
    }

    return (
        <div>
            <h2>{student.name}</h2>
            <p>Age: {student.age}</p>

            <button onClick={updateAge}>
                Update Age
            </button>
        </div>
    );
}
export default Student;