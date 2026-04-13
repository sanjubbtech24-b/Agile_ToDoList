import API from './api';

// get all users + todos
const getAllUsers = () => {
    return API.get('/user/admin/users');
};

// delete user
const deleteUser = (id) => {
    return API.delete(`/user/admin/user/${id}`);
};

const AdminServices = {
    getAllUsers,
    deleteUser
};

export default AdminServices;