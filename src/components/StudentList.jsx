import React from 'react';
import StudentCard from './StudentCard';
import './StudentList.css';

function StudentList({ students, onDeleteStudent, onEditStudent, totalStudents }) {
  return (
    <div className="student-list-container">
      <div className="list-header">
        <h2> Student Directory</h2>
        <div className="student-stats">
          <span className="total-badge">
             Total Students: {totalStudents}
          </span>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p> No students registered yet.</p>
        </div>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={onDeleteStudent}
              onEdit={onEditStudent}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentList;