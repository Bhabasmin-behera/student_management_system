import React from "react";

import StudentForm from "../components/StudentForm";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function AddStudentPage() {

  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/");
  };

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between mb-4">

        <h2>Add Student</h2>

        <Link
          to="/"
          className="btn btn-secondary"
        >
          Back
        </Link>

      </div>

      <StudentForm
        fetchStudents={handleSuccess}
      />

    </div>
  );
}

export default AddStudentPage;