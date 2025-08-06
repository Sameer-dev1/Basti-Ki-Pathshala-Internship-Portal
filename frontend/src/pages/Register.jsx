import { useState } from 'react';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', role: 'Intern' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/register', form);
    alert("Registered successfully!");
  };

  return (
    < div className="container">
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input name="name" placeholder="Full Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="whatsapp" placeholder="WhatsApp Number" onChange={handleChange} required />
      <select name="role" onChange={handleChange}>
        <option value="Intern">Intern</option>
        <option value="Volunteer">Volunteer</option>
      </select>
      <button type="submit">Submit</button>
    </form>
    </div>
  );
}
export default Register;
