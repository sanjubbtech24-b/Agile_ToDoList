import React from "react";
import {Link} from 'react-router-dom';
import ToDo from'../../assets/images/todolist.avif';
import "./Landing.css";
const Landing = () => {
  return (
    <div className ="hero">
        <div className ="intro-text">
            <h1>
                <span className ="tagline1">Organize Work and Life</span>
                <span className ="tagline2"> Finally</span>
            </h1>
            <p>
                Type anything into the task feld and ToDoList<br/>
                on-of-its kind natural language recognition will instantly fill your todo list
            </p>
            <Link className ="btn red" to = "/register">Register Now!</Link> 
            <Link className ="btn blue" to = "/login">Login</Link> 
        </div>
      <div className ="">
        <img src={ToDo} alt ="img" width={'100%'} height={515} />
      </div>
    </div>
  )
}

export default Landing
