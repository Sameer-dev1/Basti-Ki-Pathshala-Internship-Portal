import { useEffect, useState } from 'react';
import axios from 'axios';

function Admin() {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/applicants')
      .then(res => setApplicants(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Admin Panel</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>WhatsApp</th><th>Role</th></tr>
        </thead>
        <tbody>
          {applicants.map(app => (
            <tr key={app.id}>
              <td>{app.name}</td>
              <td>{app.email}</td>
              <td>{app.whatsapp}</td>
              <td>{app.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Admin;
