import React, { useEffect, useState } from 'react';
import AdminServices from '../../Services/AdminServices';
import Navbar from '../../components/Layout/Navbar';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
    const [usersData, setUsersData] = useState([]);

    const getUsers = async () => {
        try {
            const { data } = await AdminServices.getAllUsers();
            setUsersData(data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    // delete user
    const handleDelete = async (id) => {
        try {
            await AdminServices.deleteUser(id);
            toast.success("User deleted");
            getUsers();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <h2>Admin Dashboard</h2>

                {usersData.map((item, index) => (
                    <div key={index} className="card mt-3 p-3">

                        {/* USER INFO */}
                        <h5>User: {item.user.username}</h5>
                        <p>Email: {item.user.email}</p>

                        <button
                            className="btn btn-danger mb-3"
                            onClick={() => handleDelete(item.user._id)}
                        >
                            Delete User
                        </button>

                        {/* TODOS */}
                        <h6>Todos:</h6>
                        {item.todos.length === 0 ? (
                            <p>No todos</p>
                        ) : (
                            item.todos.map((todo, i) => (
                                <div key={i} className="border p-2 mb-2">
                                    <strong>{todo.title}</strong>
                                    <p>{todo.description}</p>
                                    <span>
                                        {todo.isCompleted ? "✅ Completed" : "❌ Incomplete"}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                ))}
            </div>
        </>
    );
};

export default AdminDashboard;