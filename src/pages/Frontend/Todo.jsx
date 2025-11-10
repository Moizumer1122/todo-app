
import { useState,useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';


function Todo() {
  const [name, setName] = useState('');
  const [hobby, setHobby] = useState('');
  const [location, setLocation] = useState('');
  const [submittedData, setSubmittedData] = useState([]);
  const [id,setId] = useState(1);
  const [editid,seteditId] = useState(null);
const [Edit,setEdit] = useState(false);

useEffect(() => {

const storedData = localStorage.getItem("todo")
const initalData = storedData ? JSON.parse(storedData) : [];
setSubmittedData(initalData)
}, [])


  const handleNameChange = (e) => setName(e.target.value);
  const handleLocationChange = (e) => setLocation(e.target.value);
  const handleHobbyChange = (e) => setHobby(e.target.value);

const handleEdit = (item) =>{
setName(item.name)
setHobby(item.hobby)
setLocation(item.location)
seteditId(item.id)
setEdit(true)


}
  const handleSubmit = (e) => {
    e.preventDefault();
if(!name || !location || !hobby){
  alert("alll fields are required")
  return
}
    
    const newData = {
      id: id, 
      name,
      hobby,
      location,
      
    };


// data getting, convert array,add existing array new todo,set item updated todo  

if(Edit){
 const updatedData = submittedData.map((item)=>
  item.id === editid  ? {...item,name,hobby,location} :item
  )
   setSubmittedData(updatedData);
 localStorage.setItem('todo',JSON.stringify(updatedData));
 setEdit(false);
 seteditId(null);
  
}else{
  const storedData = localStorage.getItem("todo")
const StoredTodo = storedData ? JSON.parse(storedData) : [];
const updateTodo = [...StoredTodo,newData]
localStorage.setItem("todo",JSON.stringify(updateTodo));
 setSubmittedData([...submittedData, newData]);
setId(id+1)
}
    
    setName('');
    setLocation('');
    setHobby('');
  };

const handleDelete =(id)=>{
  const updatedData= submittedData.filter(item=>item.id!==id);
setSubmittedData(updatedData);

    const StoredData = localStorage.getItem("todo");
   const StoredTodo = StoredData ? JSON.parse(StoredData) : [];
   const updateTodo = StoredTodo.filter(todo=>todo.id!==id);
   localStorage.setItem("todo",JSON.stringify(updateTodo));
     setName('');
    setLocation('');
    setHobby('')
}

  return (
    <>
      <div className="container mt-4">
        <h1 className="text-center">Todo List</h1>
        

        <form onSubmit={handleSubmit} className="mb-4">
          <div className="row">
            <div className="col-md-4">
              <input
                type="text"
                placeholder="Enter your name..."
                className="form-control mb-2"
                value={name}
                onChange={handleNameChange}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                placeholder="Enter your hobby..."
                className="form-control mb-2"
                value={hobby}
                onChange={handleHobbyChange}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                placeholder="Enter your location..."
                className="form-control mb-2"
                value={location}
                onChange={handleLocationChange}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100" >
       {Edit   ?"update":"add"}
          
          </button>
        </form>

  <table className="table table-striped table-bordered">
          <thead className="thead-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Hobby</th>
              <th>Location</th>
             
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {submittedData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.hobby}</td>
                <td>{item.location}</td>
                <td>
                  {/* Edit and Delete Buttons */}
              <button
  className="btn btn-warning btn-sm me-2" onClick={()=>handleEdit(item)}
>
  Edit
</button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Todo;
