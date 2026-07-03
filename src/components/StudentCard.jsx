import React from 'react';
import StyledButton from './StyledButton';
import './StudentCard.css';

function StudentCard({ student, onDelete, onEdit }) {
  const getYearLabel = (year) => {
    const years = {
      '1': '1st Year',
      '2': '2nd Year',
      '3': '3rd Year',
      '4': '4th Year'
    };
    return years[year] || year;
  };

  return (
    <div className="student-id">
      <div className="student-header">
        <h3 className="student-name">{student.name}</h3>
        <span className="student-year">{getYearLabel(student.year)}</span>
      </div>
      
      <div className="student-details">
        <p><span className="label">ID:</span> {student.studentId}</p>
        <p><span className="label">Course:</span> {student.course}</p>
        <p><span className="label">Email:</span> {student.email}</p>
      </div>

      <div className="student-actions">
        <StyledButton 
          variant="secondary" 
          onClick={() => onEdit(student)}
        >
           Edit
        </StyledButton>
        <StyledButton 
          variant="danger" 
          onClick={() => onDelete(student.id)}
        >
           Remove
        </StyledButton>
      </div>
    </div>
  );
}

export default StudentCard;