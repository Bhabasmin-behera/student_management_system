import React, {
  useEffect,
  useState,
  useCallback,
} from "react";

import API from "../services/api";

import StudentList from "../components/StudentList";
import Pagination from "../components/Pagination";

import { Link } from "react-router-dom";

function StudentsPage() {
  const [students, setStudents] =
    useState([]);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const [search, setSearch] = useState("");

  const fetchStudents = useCallback(
    async () => {
      try {
        const res = await API.get(
          `/students?page=${currentPage}&limit=5&search=${search}`
        );

        setStudents(res.data.data);

        setTotalPages(
          res.data.totalPages
        );
      } catch (error) {
        console.log(error);
      }
    },
    [currentPage, search]
  );

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between mb-4">

        <h2>Student Details</h2>

        <Link
          to="/add-student"
          className="btn btn-primary"
        >
          Add Student
        </Link>

      </div>

      <input
        type="text"
        placeholder="Search by ID or Name"
        className="form-control mb-3"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <StudentList
        students={students}
        fetchStudents={fetchStudents}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={
          setCurrentPage
        }
      />

    </div>
  );
}

export default StudentsPage;