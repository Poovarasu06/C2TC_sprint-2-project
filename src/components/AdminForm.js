import React, { useState, useEffect } from 'react';
import './AdminForm.css';

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
const [id, setId] = useState('');
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

useEffect(() => {
if (editingAdmin) {
setId(editingAdmin.id);
setName(editingAdmin.name);
setEmail(editingAdmin.email);
setPassword(editingAdmin.password);
} else {
setId('');
setName('');
setEmail('');
setPassword('');
}
}, [editingAdmin]);

const handleSubmit = async (e) => {
e.preventDefault();

// Don’t send ID when creating a new admin
const adminData = editingAdmin
  ? { id, name, email, password }
  : { name, email, password };

try {
  const url = editingAdmin
    ? `http://localhost:8080/adminservice/${id}`
    : 'http://localhost:8080/adminservice';

  const method = editingAdmin ? 'PUT' : 'POST';

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(adminData),
  });

  fetchAdmins();
  setEditingAdmin(null);
  setId('');
  setName('');
  setEmail('');
  setPassword('');
} catch (error) {
  console.error('Error saving admin:', error);
}


};

return (
<div className="form-container">
<h2>{editingAdmin ? 'Edit Admin' : 'Add Admin'}</h2>
<form onSubmit={handleSubmit}>
{editingAdmin && (
<input
type="number"
value={id}
onChange={(e) => setId(e.target.value)}
placeholder="Admin ID"
required
disabled
/>
)}

    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Admin Name"
      required
    />
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Admin Email"
      required
    />
    <input
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Admin Password"
      required
    />
    <button type="submit">
      {editingAdmin ? 'Update Admin' : 'Add Admin'}
    </button>
  </form>
</div>


);
};

export default AdminForm;