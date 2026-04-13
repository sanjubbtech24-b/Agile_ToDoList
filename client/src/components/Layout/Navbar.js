import React, {useState, useEffect} from "react";
import {Link, useNavigate} from 'react-router-dom';
import toast from 'react-hot-toast';

const Navbar = () => {

    const [username, setUsername] = useState(' ');
    const navigate = useNavigate();
    const data = JSON.parse(localStorage.getItem("todoapp"));

    //logout function
    const logoutHandler = () => {
        localStorage.removeItem('todoapp');
        toast.success("Logout Successful");
        navigate('/login');
    };

    //get username
    useEffect(() =>{
        const userData = JSON.parse(localStorage.getItem('todoapp'));
        console.log("username data ===>", userData?.user?.username);
        setUsername(userData && userData.user.username);
    },[]);

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
      <h4 className = "navbar-brand">
        <i className="fa-duotone fa-solid fa-user-tie"></i>&nbsp;
        <i>Welcome </i> {username}! &nbsp;

        <span style={{fontSize: "14px", color: "gray"}}>
        ({data?.user?.role === "admin" ? "Admin " : "User 👤"})
        </span>

      </h4>
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/home">Home</Link>
        </li>

          {data?.user?.role !== "admin" && (
          <li className="nav-item">
          <Link className="nav-link" to="/todolist">My List</Link>
          </li>
        )}
        <li className="nav-item">
          <button className="nav-link" title = "Logout" onClick={logoutHandler}>
            <i className="fa-solid fa-power-off text-danger fa-1.5x"></i></button>
        </li>
      </ul>
      
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar;
