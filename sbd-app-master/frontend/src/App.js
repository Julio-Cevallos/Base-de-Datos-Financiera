import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        id: '',
        correo: '',
        nombre: '',
        password: '',
    });
    const [updateData, setUpdateData] = useState({
        id: '',
        correo: '',
        nombre: '',
        password: '',
    });
    const [deleteId, setDeleteId] = useState('');

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:3001/usuarios');
            setUsers(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    const createUser = async () => {
        try {
            const response = await axios.post('http://localhost:3001/usuarios/create', formData);
            if (response.data) {
                alert('Usuario creado con exito');
                fetchUsers();
            }
        } catch (err) {
            console.error(err);
            alert(err);
        }
    };

    const updateUser = async (endpoint) => {
        try {
            const response = await axios.post(`http://localhost:3001/usuarios/update-${endpoint}`, updateData);
            if (response.data) {
                alert('actualizado con exito');
                fetchUsers();
            }
        } catch (err) {
            console.error(err);
            alert(err);
        }
    };

    const deleteUser = async () => {
        try {
            const response = await axios.post('http://localhost:3001/usuarios/delete', {
                id: deleteId,
            });
            if (response.data) {
                alert('User deleted successfully!');
                fetchUsers();
            }
        } catch (err) {
            console.error(err);
            alert(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>G10 App</h1>

            <h2>Crear Usuario</h2>
            <div>
                <input
                    type="text"
                    placeholder="User ID"
                    value={formData.id}
                    onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={formData.correo}
                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Name"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button onClick={createUser}>Crear</button>
            </div>

            <h2>Modificar</h2>
            <input
                    type="text"
                    placeholder="User ID"
                    value={updateData.id}
                    onChange={(e) => setUpdateData({ ...updateData, id: e.target.value })}
                />
            <h4>Correo:</h4>
            <div>
                <input
                    type="email"
                    placeholder="Nuevo Email"
                    value={updateData.correo}
                    onChange={(e) => setUpdateData({ ...updateData, correo: e.target.value })}
                />
                <button onClick={() => updateUser('correo')}>Update</button>
            </div>

            <h4>Nombre:</h4>
            <div>
                <input
                    type="text"
                    placeholder="Nuevo Nombre"
                    value={updateData.nombre}
                    onChange={(e) => setUpdateData({ ...updateData, nombre: e.target.value })}
                />
                <button onClick={() => updateUser('nombre')}>Update</button>
            </div>

            <h4>Contraseña:</h4>
            <div>
                <input
                    type="text"
                    placeholder="Nuevo password"
                    value={updateData.password}
                    onChange={(e) => setUpdateData({ ...updateData, password: e.target.value })}
                />
                <button onClick={() => updateUser('password')}>Update</button>
            </div>


            <h2>Eliminar Usuario</h2>
            <div>
                <input
                    type="text"
                    placeholder="User ID"
                    value={deleteId}
                    onChange={(e) => setDeleteId(e.target.value)}
                />
                <button onClick={deleteUser}>Eliminar</button>
            </div>

            <h2>Lista de Usuarios:</h2>
            <button onClick={fetchUsers}>Actualizar</button>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>UserID</th>
                        <th>Email</th>
                        <th>Nombre</th>
                        <th>Contraseña</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.UsuarioID}>
                            <td>{user.UsuarioID}</td>
                            <td>{user.Correo}</td>
                            <td>{user.Nombre}</td>
                            <td>{user.Contraseña}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;
