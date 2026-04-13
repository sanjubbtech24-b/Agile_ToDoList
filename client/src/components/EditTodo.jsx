import React, { useState } from 'react'
import TodoServices from '../Services/TodoServices';
import toast from 'react-hot-toast';

const EditTodo = ({task, setShowModal, getUserTask}) => {
    const[title, setTitle] = useState(task?.title);
    const [description, setDescription] = useState(task?.description);
    const [isCompleted, setIsCompleted] = useState(task?.isCompleted);
    const [dueDate, setDueDate] = useState(
    task?.dueDate ? task.dueDate.substring(0,16) : ''
);
      const handleclose = ()=>{
        setShowModal(false);
      }

      const handleSelectChange =(e) =>{
        setIsCompleted(e.target.value ==="true");
      };
      const id = task?._id
      //update
      const handleSubmit = async ()=>{
        try {
            const userData = JSON.parse(localStorage.getItem('todoapp'))
            const createdBy = userData && userData.user.id;
            const data ={title, description, createdBy, isCompleted, dueDate: new Date(dueDate)};

            await TodoServices.updateTodo(id,data);
            setShowModal(false);
            toast.success("Task updated successfully!");
            setTitle('');
            setDescription('');
            getUserTask();
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
      }
      
  return (
    <>
     {task &&(


    <div className="modal" tabIndex= "-1" role ="dialog" style={{ display:"block", backgroundColor:'rgba(0,0,0,0.2)'}}>
        <div className="modal-dialog" role="document">
            <div className='modal-content'>
                <div className='modal-header'>
                    <h5 className='modal-title'>Update Task</h5>
                    <button className='btn-close' aria-label = 'close' onClick={handleclose}>
                        <span aria-hidden = "true">&times;</span>
                    </button>
                </div>
                <div className="modal-body">
                    <div className = "mb-3">
                        <label className="form-label">Title </label>
                        <input type ="text" className="form-control" value ={title} onChange={(e) => setTitle(e.target.value)}/>
                    </div>
                    <div className="form-floating">
                        <textarea className='form-control' id="floatingTextareaa" value ={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                        <label htmlFor ="floatingTextarea" >Description</label>
                    </div>

                     <div className="mb-3 mt-3">
                        <label className="form-label">Due Date & Time</label>
                        <input 
                            type="datetime-local" 
                            className="form-control"
                            value={dueDate ? dueDate.substring(0,16) : ''}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>
                    <div className = "my-3">
                        <select className="form-select" onChange = {handleSelectChange} >
                            <option selected>Select Status</option>
                            <option value="true">Complete</option>
                            <option value="false">Incomplete</option>
                        </select>
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className='btn btn-secondary'onClick={handleclose}>Close</button>
                    <button type="button" className='btn btn-primary' onClick={handleSubmit}>Update</button>
                </div>
           </div>
        </div>
    </div>
        )};
    </>
  );
};

export default EditTodo;
