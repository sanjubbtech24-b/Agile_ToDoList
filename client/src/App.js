import {Routes, Route, Navigate} from 'react-router-dom'
import Landing from './pages/Landing/Landing';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import About from './pages/About/About';
import ToDoList from './pages/Todos/ToDoList';
import  { Toaster } from 'react-hot-toast';
import Homepg from './pages/Home/Homepg';
import AdminDashboard from './pages/Admin/AdminDashboard';


const AdminRoute = ({ children }) => {
  const data = JSON.parse(localStorage.getItem("todoapp"));

  if (!data || data.user.role !== "admin") {
    return <Navigate to="/login" />;
  }

  return children;
};

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Homepg />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/todolist" element={<ToDoList />} />
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} 
/>
    
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;
