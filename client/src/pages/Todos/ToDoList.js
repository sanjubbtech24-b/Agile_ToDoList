import React, { useEffect, useState } from 'react'
import Navbar from '../../components/Layout/Navbar'
import TodoServices from '../../Services/TodoServices';
import { useActionData } from 'react-router-dom';
import Spinners from '../../components/Spinners';
import toast from 'react-hot-toast';

const ToDoList = () => {
  const [todoStatus, setTodosStatus] = useState('');
  const [filteredTask, setFilteredTask] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allTask, setAllTask] = useState([]);
  const [notifiedTasks, setNotifiedTasks] = useState(new Set());

  //get user todos
    const userData = JSON.parse(localStorage.getItem('todoapp'))
      const id = userData && userData.user.id;
  
      const getUserTask = async () =>{
        setLoading(true);
        try {
          const {data} = await TodoServices.getAllTodo(id);
          setLoading(false);
          setAllTask(data?.todos);
        } catch (error) {
          setLoading(false);
          console.log(error);
        }
      };

       const checkReminders = () => {
  const now = new Date();

  if (Notification.permission !== "granted") return;

  const updatedSet = new Set(notifiedTasks); // ✅ copy once

  allTask.forEach(task => {
    console.log("NOW:", new Date());
    console.log("TASK:", task.title, new Date(task.dueDate));
    if (
      task.dueDate &&
      !task.isCompleted &&
      new Date(task.dueDate) <= now &&
      !updatedSet.has(task._id)
    ) {
      console.log("Triggering notification for:", task.title);

      new Notification("⏰ Task Reminder", {
        body: `Your task "${task.title}" is due now!`,
        icon: "https://cdn-icons-png.flaticon.com/512/1827/1827392.png",
        requireInteraction: true
      });
         // 🔥 IN-APP POPUP (this will ALWAYS show)
      toast.error(`⏰ Task "${task.title}" is due!`);

      updatedSet.add(task._id); // ✅ update locally
    }
  });

  setNotifiedTasks(updatedSet); // ✅ update once
};

    useEffect(() =>{
      getUserTask();
    },[]);

    useEffect(() => {
    const interval = setInterval(() => {
    checkReminders();
  }, 5000); // every 5 seconds

  return () => clearInterval(interval);
}, [allTask]);

    useEffect(() => {
      const incomplete = allTask?.filter(item => item?.isCompleted === false);
      const completed = allTask?.filter(item => item?.isCompleted === true);

      if(todoStatus === 'incomplete'){
        setFilteredTask(incomplete);
      } else if(todoStatus === 'completed'){
        setFilteredTask(completed);
      } else {
        setFilteredTask(allTask);
  }
}, [todoStatus, allTask]);

  return (
    <>
    <Navbar />

    <div className="text-center mt-3">
  <button
    className="btn btn-success"
    onClick={() => {
      Notification.requestPermission().then(permission => {
        console.log("Permission:", permission);
      });
    }}
  >
    Enable Notifications 🔔
  </button>
</div>
      <div className="filter-container">
        <h4>Filter Todos By:</h4>
        <div className="filter-group">
          <select className="form-select" onChange={(e) => setTodosStatus(e.target.value)}>
            <option selected>Select Status</option>
            <option value="incomplete">Incomplete</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>
      {/*=========*/}
      {loading && <Spinners/>}
      <div className="card-container">
         {
          filteredTask.length ===0 ?(<h1>No tasks found</h1>):(filteredTask?.map((task) =>(
              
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
                  
              </div>
             
              
          )))}
          </div>
    </>
  )
}

export default ToDoList;
