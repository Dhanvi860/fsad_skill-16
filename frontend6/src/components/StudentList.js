import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./AddStudent";

function StudentList(){

const [students,setStudents] = useState([]);

const [editStudent,setEditStudent] = useState(null);

const fetchStudents = () => {

axios.get("http://localhost:8080/students")

.then(res => setStudents(res.data));

};

useEffect(()=>{

fetchStudents();

},[]);

const deleteStudent = (id) => {

axios.delete(`http://localhost:8080/students/${id}`)

.then(()=>fetchStudents());

};

const updateStudent = (e) => {

e.preventDefault();

axios.put(`http://localhost:8080/students/${editStudent.id}`,editStudent)

.then(()=>{

setEditStudent(null);

fetchStudents();

});

};

return(

<div>

<h2>Student List</h2>

<AddStudent refresh={fetchStudents}/>

{editStudent && (

<form onSubmit={updateStudent}>

<h3>Update Student</h3>

<input
value={editStudent.name}
onChange={(e)=>setEditStudent({...editStudent,name:e.target.value})}
/>

<br/>

<input
value={editStudent.email}
onChange={(e)=>setEditStudent({...editStudent,email:e.target.value})}
/>

<br/>

<input
value={editStudent.course}
onChange={(e)=>setEditStudent({...editStudent,course:e.target.value})}
/>

<br/>

<button>Update</button>

</form>

)}

<table border="1">

<thead>

<tr>

<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Course</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{students.map(s => (

<tr key={s.id}>

<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.course}</td>

<td>

<button onClick={()=>setEditStudent(s)}>Edit</button>

<button onClick={()=>deleteStudent(s.id)}>Delete</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

export default StudentList;