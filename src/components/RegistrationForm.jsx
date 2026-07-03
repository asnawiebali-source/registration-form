import React, { useState, useEffect } from 'react';
import StyledButton from './StyledButton';
import './RegistrationForm.css';

function RegistrationForm({ 
  onAddStudent, 
  editingStudent, 
  onUpdateStudent, 
  onCancelEdit 
}) {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    course: '',
    email: '',
    year: ''
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('');


  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name || '',
        studentId: editingStudent.studentId || '',
        course: editingStudent.course || '',
        email: editingStudent.email || '',
        year: editingStudent.year || ''
      });
      setSubmitStatus('');
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (submitStatus) setSubmitStatus('');
  };

  const validate = () => {
    const newErrors = {};
    const { name, studentId, course, email, year } = formData;

    if (!name.trim()) newErrors.name = 'Name is required';
    else if (name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';

    if (!studentId.trim()) newErrors.studentId = 'Student ID is required';
    else if (studentId.trim().length < 3) newErrors.studentId = 'Student ID must be at least 3 characters';

    if (!course.trim()) newErrors.course = 'Course is required';

    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email address';

    if (!year.trim()) newErrors.year = 'Year is required';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus('');
      return;
    }
    
    if (editingStudent) {
      
      onUpdateStudent({ ...formData, id: editingStudent.id });
      setSubmitStatus(' Student updated successfully!');
    } else {
    
      onAddStudent(formData);
      setSubmitStatus(' Student added successfully!');
    }
    
    setErrors({});
    setFormData({ name: '', studentId: '', course: '', email: '', year: '' });
  };

  const handleReset = () => {
    setFormData({ name: '', studentId: '', course: '', email: '', year: '' });
    setErrors({});
    setSubmitStatus('');
    if (editingStudent) {
      onCancelEdit();
    }
  };

  return (
    <div className="registration-card">
      <h2 className="form-title">
        {editingStudent ? ' Edit Student' : ' Add New Student'}
      </h2>
      <p className="form-subtitle">
        {editingStudent 
          ? 'Update the student details below' 
          : 'Fill in the details to register a student'}
      </p>
      
      {submitStatus && (
        <div className="alert success">{submitStatus}</div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className={errors.name ? 'error' : ''}
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="studentId">Student ID</label>
          <input
            type="text"
            id="studentId"
            name="studentId"
            className={errors.studentId ? 'error' : ''}
            placeholder="Enter student ID"
            value={formData.studentId}
            onChange={handleChange}
          />
          {errors.studentId && <span className="error-text">{errors.studentId}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="course">Course</label>
          <select
            id="course"
            name="course"
            className={errors.course ? 'error' : ''}
            value={formData.course}
            onChange={handleChange}
          >
            <option value="">Select course</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Engineering">Computer Engineering</option>
            <option value="Business">Nursing</option>
   
          </select>
          {errors.course && <span className="error-text">{errors.course}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            className={errors.email ? 'error' : ''}
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="year">Year Level</label>
          <select
            id="year"
            name="year"
            className={errors.year ? 'error' : ''}
            value={formData.year}
            onChange={handleChange}
          >
            <option value="">Select year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>
          {errors.year && <span className="error-text">{errors.year}</span>}
        </div>

        <div className="form-actions">
          <StyledButton variant="primary" type="submit">
            {editingStudent ? ' Update Student' : ' Add Student'}
          </StyledButton>
          <StyledButton variant="outline" type="button" onClick={handleReset}>
            {editingStudent ? ' Cancel' : ' Cancel'}
          </StyledButton>
        </div>
      </form>
    </div>
  );
}

export default RegistrationForm;