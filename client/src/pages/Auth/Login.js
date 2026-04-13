import React, {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Authstyle.css';
import Authservices from '../../Services/Authservices';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../../Utils/ErrorMessage';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  //login function
  const loginhandler = async (e) =>{
    
   try{
      e.preventDefault();
      const data = {email, password, role};
      console.log("Sending data:", data); 
      const res = await Authservices.loginUser(data);
      localStorage.setItem('todoapp', JSON.stringify(res.data));
      toast.success(res.data.message);
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
      
      console.log(res.data);
   } catch (err) {
    toast.error(getErrorMessage(err));
      console.log(err);
   }
  };
  return (
    <div className ="form-container">
      <div className ="form">
        <div className="mb-3">
          <i className ="fa-solid fa-circle-user" style={{
      fontSize: "50px",
      color: "white",
      animation: "pulse 2s infinite"
    }}></i>
        </div>
        <div className="mb-3">
          <input type="email" className="form-control" placeholder="Enter email" 
          value={email} onChange = {(e) => setEmail(e.target.value)}/>
        </div>
        <div className="mb-3">
          <input type="password" className="form-control" placeholder="Enter password"
          value={password} onChange = {(e) => setPassword(e.target.value)}/>
        </div>
        <div className="form-bottom">
          <p className="text-center"> Not a user? Please
            <Link to ="/register"> Register</Link>
          </p>
          <div className="mb-3 text-center">
              <p style={{ color: "white", fontWeight: "bold" }}>Login As</p>

              <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
    
              <button
                type="button"
                onClick={() => setRole("user")}
                className={`role-btn ${
                role === "user" ? "role-active-user" : "role-inactive"
                }`}
              >
              User
              </button>

              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`role-btn ${
                role === "admin" ? "role-active-admin" : "role-inactive"
                }`}
              >
              Admin
            </button>

          </div>

          <p style={{ fontSize: "12px", color: "#ddd", marginTop: "5px" }}>
            Selected: {role === "admin" ? "Admin " : "User "}
          </p>
        </div>
          <button type ="submit" className="login-btn" onClick = {loginhandler}>LOGIN</button>
        </div>
      </div>
    </div>
  )
}

export default Login;
