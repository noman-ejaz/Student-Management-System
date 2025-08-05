import React,{Component} from 'react';
import {Modal, Col, Row, Form, Button} from 'react-bootstrap';
import {FormControl, FormGroup, FormLabel} from 'react-bootstrap';
import { updateTeacher } from '../services/TeacherService';



const UpdateTeacherModal = (props) => {

    const handleSubmit = (e) => {
        e.preventDefault();
        updateTeacher(props.teacher.teacherId, e.target)
        .then((result)=>{
            alert(result);
            props.setUpdated(true);
        },
        (error)=>{
            alert("Failed to Update Teacher");
        })
    };

    return(
        <div className="container">

            <Modal
                {...props}
                size="lg"
                aria-labelledby="contained-modal-title-vcenter"
                centered >

                <Modal.Header closeButton>
                    <Modal.Title id="contained-modal-title-vcenter">
                        Update Teacher Information
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row>
                        <Col sm={12}>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group controlId="teacherName">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control type="text" name="teacherName" required defaultValue={props.teacher.teacherName} placeholder="" />
                            </Form.Group>

                           
                            <Form.Group controlId="Email">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="text" name="Email" required defaultValue={props.teacher.Email} placeholder="" />
                            </Form.Group>
                            <Form.Group controlId="Qualification">
                                    <Form.Label>Qualification</Form.Label>
                                    <Form.Control type="text" name="Qualification" required defaultValue={props.teacher.Qualification} placeholder="" />
                            </Form.Group>
                            <Form.Group>
                                <p></p>
                                <Button variant="primary" type="submit">
                                    Submit
                                </Button>
                            </Form.Group>
                            </Form>
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                <Button variant="danger" type="submit" onClick={props.onHide}>
                        Close
                </Button>

                </Modal.Footer>
            </Modal>
        </div>
    );
};


export default UpdateTeacherModal;