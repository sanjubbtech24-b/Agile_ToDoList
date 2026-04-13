import API from './api';

//create todo
const createTodo = (data) =>{
    return API.post('/todo/create', data);
}

//get all todo
const getAllTodo = (id) =>{
    return API.post('/todo/getAll', id);
}

//update todo
const updateTodo = (id, data) =>{
    return API.patch('/todo/update/' +id, data);
}

const deleteTodo =(id) =>{
    return API.delete('/todo/delete/' +id);
};

const TodoServices = {createTodo,getAllTodo,updateTodo, deleteTodo};

export default TodoServices;