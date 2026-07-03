import React, { useState } from 'react';
import './App.css';
import NavigationBar from './components/NavigationBar';
import RegistrationForm from './components/RegistrationForm';
import StudentList from './components/StudentList';
import Footer from './components/Footer';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const startEditing = (student) => {
    setEditingStudent(student);
  };

  const updateStudent = (updatedStudent) => {
    setStudents(students.map(student => 
      student.id === updatedStudent.id ? updatedStudent : student
    ));
    setEditingStudent(null);
  };

  const cancelEditing = () => {
    setEditingStudent(null);
  };

  return (
    <div className="app-wrapper">
      <NavigationBar studentCount={students.length} />
      
      <main className="container">
        <RegistrationForm 
          onAddStudent={addStudent}
          editingStudent={editingStudent}
          onUpdateStudent={updateStudent}
          onCancelEdit={cancelEditing}
        />
        
        <StudentList 
          students={students} 
          onDeleteStudent={deleteStudent}
          onEditStudent={startEditing}
          totalStudents={students.length}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;