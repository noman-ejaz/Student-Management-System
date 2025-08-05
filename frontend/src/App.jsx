import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Students from "./components/Student";
import Manage from "./components/Manage";
import ManageTeacher from "./components/ManageTeachers";
import Teachers from "./components/Teachers";

function App() {
  return (
    <BrowserRouter>
      <Navigation />
       <Routes>
         <Route exact path="/" element={<Home/>} />
         <Route path="/student" element={<Students/>} />
         <Route path="/manage" element={<Manage/>} />
          <Route path="/teacher" element={<Teachers/>} />
        <Route path="/manageteachers" element={<ManageTeacher/>} />
       </Routes>
    </BrowserRouter>
  );
}

export default App;