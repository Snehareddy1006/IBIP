import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './AdminSignup.css';

const AdminSignup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/register', formData);
      alert('Admin registered successfully');
      navigate('/admin/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Admin signup failed');
    }
  };

  return (
    <div className="form-container">
      <h2>Admin Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Admin Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Admin Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Register Admin</button>
      </form>

      <p>Already an admin? <Link to="/admin/login">Login here</Link></p>
    </div>
  );
};

export default AdminSignup;
