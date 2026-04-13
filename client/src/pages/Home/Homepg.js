import React,{useState,useEffect} from 'react'
import Navbar from '../../components/Layout/Navbar';
import PopModal from '../../components/PopModal';
import TodoServices from '../../Services/TodoServices';
import Card from '../../components/Card/Card';
import Spinners from '../../components/Spinners';

const Homepg = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const[title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [allTask, setAllTask] = useState([]);
  //handle Modal
  const openModalHandler =() =>{
    setShowModal(true);
  };
  //search
  const handleSearch =(e)=>{
    const query = e.target.value;
    let filterList = allTask.filter(item => item.title.toLowerCase().match(query.toLowerCase()));
    console.log("Filtered List ===>", filterList);
    setSearchQuery(query);
    if(query && filterList.length >0){
      setAllTask(filterList && filterList);
    }else{
      getUserTask();
    }
  }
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
  useEffect(() =>{
    getUserTask();
  },[])
  return (
    <>
    <Navbar />
      <div className = "container">
        <div className = "add-task">
          <h1>Your Tasks</h1>
          <input type ="search" placeholder = "Search Task" value={searchQuery} onChange ={handleSearch} />
          <button className="btn btn-black" onClick={openModalHandler}><i className="fa-solid fa-plus"></i></button>
        </div>
        {loading? (<Spinners/>)
        :(allTask && <Card allTask={allTask} getUserTask={getUserTask}/>)}
        {/* ===============Modal==============*/}
        <PopModal 
        showModal={showModal}
        setShowModal={setShowModal}
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        getUserTask={getUserTask}/>
      </div>
    </>
  );
}

export default Homepg;
