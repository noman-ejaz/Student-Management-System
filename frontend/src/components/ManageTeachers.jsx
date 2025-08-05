import React, { useEffect, useState } from 'react';
import { Table, Button, ButtonToolbar } from 'react-bootstrap';
import { FaEdit } from 'react-icons/fa';
import { RiDeleteBin5Line } from 'react-icons/ri';
import { getTeachers, deleteTeacher } from '../services/TeacherService';
import AddTeacherModal from "./AddTeacherModal";
import UpdateTeacherModal from "./UpdateTeacherModal";

const ManageTeacher = () => {
  const [teachers, setTeachers] = useState([]);
  const [addModalShow, setAddModalShow] = useState(false);
  const [editModalShow, setEditModalShow] = useState(false);
  const [editTeacher, setEditTeacher] = useState([]);
  const [isUpdated, setIsUpdated] = useState(false);

  useEffect(() => {
    let mounted = true;
    if (teachers.length && !isUpdated) return;

    getTeachers().then((data) => {
      if (mounted) {
        setTeachers(data);
      }
    });

    return () => {
      mounted = false;
      setIsUpdated(false);
    };
  }, [isUpdated, teachers]);

  const handleUpdate = (e, tech) => {
    e.preventDefault();
    setEditModalShow(true);
    setEditTeacher(tech);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setAddModalShow(true);
  };

  const handleDelete = (e, teacherId) => {
    if (window.confirm('Are you sure ?')) {
      e.preventDefault();
      deleteTeacher(teacherId).then(
        (result) => {
          alert(result);
          setIsUpdated(true);
        },
        (error) => {
          alert("Failed to Delete Teacher");
        }
      );
    }
  };

  const AddModelClose = () => setAddModalShow(false);
  const EditModelClose = () => setEditModalShow(false);

  return (
    <div className="container-fluid side-container">
      <div className="row side-row">
        <p id="manage"></p>
        <Table striped bordered hover className="react-bootstrap-table" id="dataTable">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Qualifications</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((tech) => (
              <tr key={tech.id}>
                <td>{tech.teacherId}</td>
                <td>{tech.teacherName}</td>
                <td>{tech.Email}</td>
                <td>{tech.Qualification}</td>
                <td>
                  <Button
                    className="mr-2"
                    variant="danger"
                    onClick={(event) => handleDelete(event, tech.teacherId)}
                  >
                    <RiDeleteBin5Line />
                  </Button>
                  <span>&nbsp;&nbsp;&nbsp;</span>
                  <Button className="mr-2" onClick={(event) => handleUpdate(event, tech)}>
                    <FaEdit />
                  </Button>
                  <UpdateTeacherModal
                    show={editModalShow}
                    teacher={editTeacher}
                    setUpdated={setIsUpdated}
                    onHide={EditModelClose}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        <ButtonToolbar>
          <Button variant="primary" onClick={handleAdd}>
            Add Teacher
          </Button>
          <AddTeacherModal show={addModalShow} setUpdated={setIsUpdated} onHide={AddModelClose} />
        </ButtonToolbar>
      </div>
    </div>
  );
};

export default ManageTeacher;
