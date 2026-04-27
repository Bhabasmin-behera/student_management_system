
import React from "react";

import "bootstrap/dist/css/bootstrap.min.css";

import {
  Routes,
  Route,
} from "react-router-dom";

import StudentsPage from "./pages/studentsPage";
import AddStudentPage from "./pages/addStudentPage";
import EditStudentPage from "./pages/EditStudentPage";

function App() {
  return (
    
      <Routes>

        <Route
          path="/"
          element={<StudentsPage />}
        />

        <Route
          path="/add-student"
          element={<AddStudentPage />}
        />

        <Route
          path="/edit-student/:id"
          element={<EditStudentPage />}
        />

      </Routes>
  );
}

export default App;