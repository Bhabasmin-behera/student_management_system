import React, {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import API from "../services/api";

import Swal from "sweetalert2";

function EditStudentPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  useEffect(() => {
    fetchStudent();
  }, []);

  const fetchStudent = async () => {
    try {
      const res = await API.get(
        `/students/${id}`
      );

      setFormData({
        name: res.data.data.name,
        email: res.data.data.email,
        age: res.data.data.age,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(
        `/students/${id}`,
        formData
      );

      Swal.fire(
        "Success",
        "Student Updated",
        "success"
      );

      navigate("/");
    } catch (error) {
      Swal.fire(
        "Error",
        "Update failed",
        "error"
      );
    }
  };

  return (
    <div className="container mt-5">
      <h2>Edit Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          className="form-control mb-3"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          className="form-control mb-3"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Update Student
        </button>
      </form>
    </div>
  );
}

export default EditStudentPage;