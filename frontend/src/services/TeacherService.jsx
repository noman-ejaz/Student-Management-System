import axios from 'axios';

export function getTeachers() {
  return axios.get('http://127.0.0.1:8000/teachers/')
    .then(response => response.data)
}


export function deleteTeacher(teacherId) {
  return axios.delete('http://127.0.0.1:8000/teachers/' + teacherId + '/', {
   method: 'DELETE',
   headers: {
     'Accept':'application/json',
     'Content-Type':'application/json'
   }
  })
  .then(response => response.data)
}

export function addTeacher(teacher){
  return axios.post('http://127.0.0.1:8000/teachers/', {
    teacherId:null,
    teacherName:teacher.teacherName.value,
    Qualification:teacher.Qualification.value,
    Email:teacher.Email.value,
  })
    .then(response=>response.data)
}

export function updateTeacher(techid, teacher) {
  return axios.put('http://127.0.0.1:8000/teachers/' + techid + '/', {
    teacherId:null,
    teacherName:teacher.teacherName.value,
    Qualification:teacher.Qualification.value,
    Email:teacher.Email.value,
  })
   .then(response => response.data)
}