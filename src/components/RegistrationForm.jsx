import React, { useState } from 'react';
import StyledButton from './StyledButton';
import './RegistrationForm.css';

function RegistrationForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    course: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('');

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
    const { fullName, studentId, course, email, password } = formData;

    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!studentId.trim()) newErrors.studentId = 'Student ID is required';
    if (!course.trim()) newErrors.course = 'Course is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email address';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';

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
    setErrors({});
    setSubmitStatus('✅ Registration successful!');
    setFormData({ fullName: '', studentId: '', course: '', email: '', password: '' });
  };

  const handleReset = () => {
    setFormData({ fullName: '', studentId: '', course: '', email: '', password: '' });
    setErrors({});
    setSubmitStatus('');
  };

  return (
    <div className="registration-card">
      <h2 className="form-title">Student Registration Form</h2>
      <p className="form-subtitle">Please complete the form below.</p>
      
      {submitStatus && (
        <div className="alert success">{submitStatus}</div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            className={errors.fullName ? 'error' : ''}
            placeholder="Enter full name"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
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
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            className={errors.password ? 'error' : ''}
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

       
        <div className="form-actions">
          <StyledButton variant="primary" type="submit">
            Submit
          </StyledButton>
          <StyledButton variant="outline" type="button" onClick={handleReset}>
            Reset
          </StyledButton>
        </div>
      </form>
    </div>
  );
}

export default RegistrationForm;