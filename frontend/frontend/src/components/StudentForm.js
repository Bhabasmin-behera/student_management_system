
import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";

function StudentForm({ fetchStudents }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [marks, setMarks] = useState([
    {
      subject: "",
      marks: "",
    },
  ]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleMarksChange = (
    index,
    field,
    value
  ) => {
    const updatedMarks = [...marks];

    updatedMarks[index][field] = value;

    setMarks(updatedMarks);
  };

  const addMoreMarks = () => {
    setMarks([
      ...marks,
      {
        subject: "",
        marks: "",
      },
    ]);
  };

  const removeMarkField = (index) => {
    const updatedMarks = marks.filter(
      (_, i) => i !== index
    );

    setMarks(updatedMarks);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/students", {
        ...formData,
        marks,
      });

      Swal.fire(
        "Success",
        "Student Created",
        "success"
      );

      fetchStudents();

      setFormData({
        name: "",
        email: "",
        age: "",
      });

      setMarks([
        {
          subject: "",
          marks: "",
        },
      ]);
    } catch (error) {
      console.log(error);

      Swal.fire(
        "Error",
        "Failed to create student",
        "error"
      );
    }
  };

  return (
    <div className="card p-4 mb-4">
      <h3 className="mb-3">
        Add Student
      </h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="form-control mb-3"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-3"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          className="form-control mb-3"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <h5>Student Marks</h5>

        {marks.map((item, index) => (
          <div
            key={index}
            className="border p-3 mb-3"
          >
            <input
              type="text"
              placeholder="Subject"
              className="form-control mb-2"
              value={item.subject}
              onChange={(e) =>
                handleMarksChange(
                  index,
                  "subject",
                  e.target.value
                )
              }
              required
            />

            <input
              type="number"
              placeholder="Marks"
              className="form-control mb-2"
              value={item.marks}
              onChange={(e) =>
                handleMarksChange(
                  index,
                  "marks",
                  e.target.value
                )
              }
              required
            />

            {marks.length > 1 && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() =>
                  removeMarkField(index)
                }
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="btn btn-secondary mb-3"
          onClick={addMoreMarks}
        >
          Add More Subject
        </button>

        <br />

        <button className="btn btn-primary">
          Save Student
        </button>
      </form>
    </div>
  );
}

export default StudentForm;