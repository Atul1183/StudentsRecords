import React from "react";
import exportExcel from "./utils/exportExcel";

const StudentTable = ({ students, deleteStudent, setEditStudent }) => {
  return (
    <div>

      <button className="DOWNLOAD" onClick={() => exportExcel(students)}>
        Download Excel
      </button>

      <table border="1" cellPadding="10" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.age}</td>

              <td>
                <button onClick={() => setEditStudent(s)}>Edit</button>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default StudentTable;