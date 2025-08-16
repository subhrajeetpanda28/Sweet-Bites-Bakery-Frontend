import React, { useState } from 'react';
import '../styles/Login.css';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert('Login functionality will be added soon.');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    alert('Registration functionality will be added soon.');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isRegistering ? 'Register' : 'Login'}</h2>

        {isRegistering ? (
          <form onSubmit={handleRegister}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Password" required />
            <input type="password" placeholder="Confirm Password" required />
            <button type="submit" className="btn-primary">Register</button>
            <p onClick={toggleForm}>
              Already have an account? <span>Login</span>
            </p>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Password" required />
            <button type="submit" className="btn-primary">Login</button>
            <p onClick={toggleForm}>
              Don't have an account? <span>Register</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
