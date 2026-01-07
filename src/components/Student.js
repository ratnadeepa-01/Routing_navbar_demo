import React from 'react';

function Student({ name, dept, cgpa }) {
  return (
    <div className="card shadow-sm">
      <div className="card-header text-center fw-bold bg-primary text-white">
        Student Mark List
      </div>

      <div className="card-body">
        <table className="table table-bordered">
          <tbody>
            <tr>
              <th>Name</th>
              <td>{name}</td>
            </tr>
            <tr>
              <th>Department</th>
              <td>{dept}</td>
            </tr>
            <tr>
              <th>CGPA</th>
              <td>
                <span className={cgpa >= 8 ? "text-success fw-bold" : "text-danger fw-bold"}>
                  {cgpa}
                </span>
              </td>
            </tr>
            <tr>
              <th>Result</th>
              <td>
                <span
                  className={`badge ${
                    cgpa >= 8 ? "bg-success" : "bg-warning text-dark"
                  }`}
                >
                  {cgpa >= 8 ? "PASS (Excellent)" : "PASS"}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card-footer text-center text-muted">
        Semester Result
      </div>
    </div>
  );
}

export default Student;
