import React, {useState} from 'react';
import { Link, useNavigate} from 'react-router-dom';
import './Authstyle.css';
import Authservices from '../../Services/Authservices';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../../Utils/ErrorMessage';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username,setUsername] = useState('');
    const navigate = useNavigate();
    //register function
    const registerhandler = async (e) =>{
     try{
      e.preventDefault();
      const data = {email, password, username};
      console.log("Sending data:", data); 
      const res = await Authservices.registerUser(data);
      toast.success(res.data.message);
      navigate("/login");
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
          <i className ="fa-solid fa-circle-user"></i>
        </div>
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Enter UserName" 
          value={username} onChange = {(e) => setUsername(e.target.value)}/>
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
          <p className="text-center"> Already user? Please
            <Link to ="/login"> Login</Link>
          </p>
          <button type ="submit" className="login-btn" onClick = {registerhandler}>REGISTER</button>
        </div>
      </div>
    </div>
  )
}

export default Register;
