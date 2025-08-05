import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import { getTeachers } from '../services/TeacherService';
import "../App.css";

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
   let mounted = true;
   getTeachers()
     .then(data => {
       if(mounted) {
         setTeachers(data)
       }
     })
   return () => mounted = false;
 }, [])

  return(
   <div className="container-fluid side-container">
   <div className="row side-row" >
    <p id="before-table"></p>
        <Table striped bordered hover className="react-bootstrap-table" id="dataTable">
        <thead>
            <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Qualification</th>
            </tr>
        </thead>
        <tbody>
            {teachers.map((tech) =>
            <tr key={tech.id}>
                <td>{tech.teacherId}</td>
                <td>{tech.teacherName}</td>
                <td>{tech.Email}</td>
                <td>{tech.Qualification}</td>
            </tr>)}
        </tbody>
    </Table>
    </div>
  </div>
  );
};

export default Teachers;
