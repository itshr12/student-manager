import { useEffect,useState } from "react";
import "./App.css";
import Button from "./compo/button.jsx";

function App(){

  const [name,uname]= useState([]);
  const [search,setsearch] =useState("");
  const [err,uerr]= useState("");
  const [editStudent, setEditStudent] = useState(null);
  const [add,newadd] = useState({
  name: "",
  email: "",
  course: ""
});
  const [addForm, setAddForm] = useState(false);

  const filteredStudents = name.filter((student) => {
  return (
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );
});

  async function newfetch(e) {
    console.log("created clicked");
    e.preventDefault();

    try{ const res = await fetch(`http://localhost:3001/students`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        name: add.name,
        email: add.email,
        course: add.course,

      }),})

      if (!res.ok) {
      throw new Error("failed to post new data");}
       const data = await res.json();
       uerr("");
       

        uname(previousStudents => [
    ...previousStudents,
    data]);
    

    newadd({
  name: "",
  email: "",
  course: ""
});

    setAddForm(false);}catch(er){uerr(er.message)}

    
  }

  async function updfetch(e){
    console.log("clicked..");
    e.preventDefault();

    try{const res = await fetch(`http://localhost:3001/students/${editStudent.id}`,{
      method:"PATCH",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        name: editStudent.name,
        email: editStudent.email,
        course: editStudent.course,

      }),
  })

  if(!res.ok){throw new  Error("failed to edit data")}
  uerr("");

  uname(previousStudents =>
  previousStudents.map(student =>
    student.id === editStudent.id
      ? editStudent
      : student
  )
)

  setEditStudent(null);}
  catch(e){uerr(e.message)} }


  async function dltfet(id) {
    console.log(id);

    try{
      const res= await fetch(`http://localhost:3001/students/${id}`,{
      method:"DELETE",
       });
      if (!res.ok) {
      throw new Error("failed to delete data"); }

      uerr("");
    
    uname(previousStudents => 
    previousStudents.filter(student => student.id !== id)
)    }catch(errr){
      uerr(errr.message);
    }
    }

  async function editfet(id){
    console.log(id)

    const student = name.find(student => student.id === id);
    setEditStudent(student);

    }

  useEffect(()=>{
    async function fetfun(){
      try{
        const res= await fetch("http://localhost:3001/students");
        if(!res.ok){throw new Error("Fail to get data")};
        const data= await res.json();
        uname(data);
        uerr("");

      }catch(er){
        uerr(er.message);
      }
      
    }

    fetfun();
  },[]);

  return(

    <div className="app">
      <div className="header">
        <div>
          <h1>Student Manager</h1>
          <p>Manage your students</p>
        </div>

        <button className="add-button" 
        onClick={() => setAddForm(true)}> + Add User </button>
     </div> 

     {
      err && (
        <p className="error-message">
         {err}
        </p> )
      }

     {
        <input
        className="search-input"
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        />
      }

      {
        addForm && (
        
        <form className="student-form" onSubmit={newfetch}>
          <input 
          className="form-input"
          placeholder="Name"
           value={add.name}
            onChange={(e) =>newadd({...add, name: e.target.value})} />
          <input 
          className="form-input"
          placeholder="Email"
          value={add.email}
            onChange={(e) =>newadd({...add, email: e.target.value})} />
          <input 
          className="form-input"
          placeholder="Course"
          value={add.course}
            onChange={(e) =>newadd({...add, course: e.target.value})} />

          <button className="btn">Save</button>

        </form>
      
      )}

      {
        editStudent && (
          <form className="student-form" onSubmit={updfetch}>
            <input 
            className="form-input"
            value={editStudent.name}
            onChange={(e) =>setEditStudent({...editStudent, name: e.target.value})}
             
             />
             <input 
             className="form-input"
            value={editStudent.email}
            onChange={(e) =>setEditStudent({...editStudent, email: e.target.value})}
             
             />
             <input 
             className="form-input"
            value={editStudent.course}
            onChange={(e) =>setEditStudent({...editStudent, course: e.target.value})}
             
             />
            <button className="btn">Save</button>
          </form>
        )
      }

      {
        filteredStudents.map((usr)=>(
          <div className="stu-card" key={usr.id} >
          <p className="stu-info" >Name: {usr.name}<br></br> Email: {usr.email} <br></br> Course: {usr.course}</p>
            <Button 
            text="Delete"
            clr="red"
            onclk={()=>dltfet(usr.id)}
            ></Button>

            <Button 
            text="Edit"
            clr="green"
            onclk={()=>editfet(usr.id)}
            ></Button>

          </div>
        ))
      
      }

      
      
      


    </div>
    
  )


}
export default App;

