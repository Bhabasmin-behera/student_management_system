import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Swal from "sweetalert2";

function StudentList({ students, fetchStudents }) {
    const [selectedMarks, setSelectedMarks] = useState({});
    const [loadingId, setLoadingId] = useState(null);

    const navigate = useNavigate();
    const handleViewMarks = async (studentId) => {
        try {
            // toggle hide/show
            if (selectedMarks[studentId]) {
                const updated = { ...selectedMarks };
                delete updated[studentId];
                setSelectedMarks(updated);
                return;
            }

            setLoadingId(studentId);

            const res = await API.get(`/students/${studentId}`);

            setSelectedMarks((prev) => ({
                ...prev,
                [studentId]: res.data.data.marks,
            }));
        } catch (error) {
            console.log(error);

            Swal.fire(
                "Error",
                "Unable to fetch marks",
                "error"
            );
        } finally {
            setLoadingId(null);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "are you sure?",
            text: "You want to delete this student?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Delete",
            cancelButtonText: "cancel",
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            await API.delete(`/students/${id}`);

            Swal.fire(
                "Deleted",
                "Student deleted successfully",
                "success"
            );

            fetchStudents();
        } catch (error) {
            Swal.fire(
                "Error",
                "Delete failed",
                "error"
            );
        }
    };

    const handleEditMark = async (
  studentId,
  mark
) => {

  const { value: formValues } =
    await Swal.fire({
      title: "Edit Mark",

      html: `
        <input
          id="subject"
          class="swal2-input"
          placeholder="Subject"
          value="${mark.subject}"
        />

        <input
          id="marks"
          class="swal2-input"
          placeholder="Marks"
          value="${mark.marks}"
        />
      `,

      focusConfirm: false,

      preConfirm: () => {
        return {
          subject:
            document.getElementById(
              "subject"
            ).value,

          marks:
            document.getElementById(
              "marks"
            ).value,
        };
      },
    });

  if (!formValues) return;

  try {

    const res = await API.get(
      `/students/${studentId}`
    );

    const student =
      res.data.data;

    const updatedMarks =
      student.marks.map((m) => {

        if (
          m.subject === mark.subject
        ) {
          return formValues;
        }

        return m;
      });

    await API.put(
      `/students/${studentId}`,
      {
        name: student.name,
        email: student.email,
        age: student.age,
        marks: updatedMarks,
      }
    );

    Swal.fire(
      "Success",
      "Mark Updated",
      "success"
    );

    setSelectedMarks((prev) => ({
      ...prev,
      [studentId]:
        updatedMarks,
    }));

  } catch (error) {

    Swal.fire(
      "Error",
      "Update failed",
      "error"
    );

  }
};

    return (
        <table className="table table-bordered">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Age</th>
                    <th>Marks</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {students.map((student) => (
                    <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.age}</td>

                        <td>
                            <button
                                className="btn btn-info btn-sm"
                                onClick={() =>
                                    handleViewMarks(student.id)
                                }
                            >
                                {loadingId === student.id
                                    ? "Loading..."
                                    : selectedMarks[student.id]
                                        ? "Hide Marks"
                                        : "View Marks"}
                            </button>

                            {selectedMarks[student.id] && (
                                <div className="mt-2">

                                    {selectedMarks[student.id].map(
                                        (mark, index) => (

                                            <div
                                                key={index}
                                                className="border p-2 mb-2"
                                            >

                                                <div>
                                                    <strong>
                                                        {mark.subject}
                                                    </strong>
                                                    : {mark.marks}
                                                </div>

                                                <button
                                                    className="btn btn-warning btn-sm mt-2"
                                                    onClick={() =>
                                                        handleEditMark(
                                                            student.id,
                                                            mark
                                                        )
                                                    }
                                                >
                                                    Edit Mark
                                                </button>

                                            </div>

                                        )
                                    )}

                                </div>
                            )}
                        </td>

                        <td>
                            <button
                                className="btn btn-warning btn-sm me-2"
                                onClick={() => navigate(`/edit-student/${student.id}`)}
                            >
                                Edit
                            </button>
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                    handleDelete(student.id)
                                }
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default StudentList;