import React, { useState } from 'react';
import './style/Signup.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate(); // Use navigate for redirection

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // Regex for validating email format

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('The full name is:', fullName);

    // Validation for required fields
    if (!fullName || !email || !password || !confirmPassword) {
      alert('All fields are required!');
      return;
    }

    // Email validation
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Password confirmation validation
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:2000/user/signup', {
        fullName,
        email,  // Send email along with other data
        password,
      });
      alert('User created successfully. Redirecting to login page.');
      navigate('/signin'); // Redirect to login page
    } catch (error) {
      console.error('Error:', error);
      alert('User not created. Please try again.');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className='signUpPage d-flex flex-column justify-content-center align-items-center'>
        <div className="SignUpBox d-flex flex-column">
          <h1 className='heading mx-auto py-3'>Sign up</h1>
          
          {/* Email input field */}
          <label htmlFor="email" className='Label'>Email</label>
          <input 
            className='inputField mx-auto my-2' 
            type="email" 
            id="email"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder='Enter your email' 
          />

          <label htmlFor="" className='Label'>Full name</label>
          <input 
            className='inputField mx-auto my-2' 
            type="text" 
            onChange={(e) => setFullName(e.target.value)} 
            placeholder='Enter your name' 
          />

          <label htmlFor="" className='Label'>Password</label>
          <input 
            className='inputField mx-auto my-2' 
            type="password" 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder='Enter your Password' 
          />

          <label htmlFor="" className='Label'>Confirm Password</label>
          <input 
            className='inputField mx-auto my-2' 
            type="password" 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            placeholder='Re-Enter your Password' 
          />

          <Link to='/signin'>
            <a href="/">Already have an account?</a>
          </Link>

          <button className='btn btn-primary mx-auto signUpButton my-4' type="submit">Sign up</button>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
