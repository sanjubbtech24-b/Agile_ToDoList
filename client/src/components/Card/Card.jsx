import React, { useState } from 'react'
import EditTodo from '../EditTodo';
import toast from 'react-hot-toast';
import TodoServices from '../../Services/TodoServices';

const Card = ({allTask, getUserTask}) => {
    const [showModal, setShowModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    //handle edit
   const handleEdit = (task) => {
    setSelectedTask(task);
    setShowModal(true);
};

    //handle delete
    const handleDelete = async(id) =>{
        try {
            await TodoServices.deleteTodo(id);
            toast.success("Task deleted successfully!");
            getUserTask();
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }
  return (
    <>
    <div className="card-container">
   {
    allTask?.map((task) =>(
        <>
        <div key={task._id}>
        <div className="card border-primary mb-3 mt-3" style ={{maxWidth:'18rem'}} key ={task._id}>
            <div className="card-header">
                <div className="chead">
                    <h6>{task?.title.substring(0,10)}</h6>
                    <h6 className = {task?.isCompleted === true ? 'task-cmpl' : 'task-inc'}>{task?.isCompleted === true ? 'Completed' : 'Incomplete'}</h6>
                </div>
            </div>
            <div className="card-body">
                <h6 style ={{fontWeight:"bolder"}}>{task?.title}</h6>
                <p className="card-text">{task?.description}</p>
                <h6>Date: {task?.createdAt.substring(0,10)}</h6>
                {task?.dueDate && (
                <h6 style={{ 
                color: new Date(task.dueDate) < new Date() ? 'red' : 'orange' 
                 }}>
                Due: {new Date(task.dueDate).toLocaleString()}
                </h6>
                )}
            </div>

            
            <div className="card-footer bg-transparent border-primary">
                <button className='btn btn-warning' title="Edit Task" onClick={() =>handleEdit(task)}>
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>
                <button className='btn btn-danger ms-3' title="Delete Task" onClick={() =>handleDelete(task?._id)}>
                    <i className="fa-solid fa-trash"></i>
                </button>

            </div>
        </div>
        <div>
            {showModal && selectedTask && (
                <EditTodo task = {selectedTask} setShowModal={setShowModal} getUserTask ={getUserTask}/>
            )}
        </div>
       </div>
        </>
    ))}
    </div>
   </>
  );
};

export default Card;
