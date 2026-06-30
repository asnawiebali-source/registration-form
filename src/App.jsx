import React from 'react';
import './App.css';
import NavigationBar from './components/NavigationBar';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import StyledButton from './components/StyledButton';

function App() {
  return (
    <div className="app-wrapper">
      <NavigationBar />
      
      <main className="container">
        <RegistrationForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;