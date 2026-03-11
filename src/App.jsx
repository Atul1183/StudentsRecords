import React, { useState, useEffect } from "react";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";
import StudentsData from "./components/data/studentData";
import Loader from "./components/Loader";

import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ Added loading state

  useEffect(() => {
    setTimeout(() => {
      setStudents(StudentsData);
      setLoading(false);
    }, 1000);
  }, []);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const updateStudent = (updated) => {
    setStudents(students.map((s) => (s.id === updated.id ? updated : s)));
    setEditStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={{ padding: 20 }}>
      <h2>Students Table</h2>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        setEditStudent={setEditStudent}
      />
    </div>
  );
}

export default App;