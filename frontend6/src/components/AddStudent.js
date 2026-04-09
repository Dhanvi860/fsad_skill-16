import React, { useState } from "react";
import axios from "axios";

function AddStudent({ refresh }) {

const [student,setStudent] = useState({

name:"",
email:"",
course:""

});

const handleChange = (e) => {

setStudent({

...student,
[e.target.name]: e.target.value

});

};

const handleSubmit = (e) => {

e.preventDefault();

axios.post("http://localhost:8080/students", student)

.then(() => {

refresh();

setStudent({

name:"",
email:"",
course:""

});

});

};

return(

<div>

<h3>Add Student</h3>

<form onSubmit={handleSubmit}>

<input
name="name"
placeholder="Enter Name"
value={student.name}
onChange={handleChange}
/>

<br/>

<input
name="email"
placeholder="Enter Email"
value={student.email}
onChange={handleChange}
/>

<br/>

<input
name="course"
placeholder="Enter Course"
value={student.course}
onChange={handleChange}
/>

<br/>

<button>Add Student</button>

</form>

</div>

);

}

export default AddStudent;