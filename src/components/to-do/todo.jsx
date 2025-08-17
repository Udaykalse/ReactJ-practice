import React, { useState } from 'react'

function todo() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [task, setTask]=useState('');
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [todos,setTodos]=useState([]);

  const handleAdd=()=>{
    if(task.trim()==='') return;
    setTodos([...todos,{text:task,completed:false}]);
    setTask('');
  };

  const handleDelete=(index)=>{
    const newTodos=todos.filter((_,i)=>i!==index);
    setTodos(newTodos);
  };

  const handleToggle=(index)=>{
    const newTodos =todos.map((todo,i)=> i === index ? {...todos,text:task,completed:!todo.completed}:todo);
    setTodos(newTodos);
  };

  return (
    <div>
      <h1>Todo List</h1>
      <input type="text" value={task} onChange={(e)=>setTask(e.target.value)}/>
      <button onClick={handleAdd}>Add</button>
      <ul>
        {
          todos.map((todo,index)=>(
            <li key={index}>
              <span onClick={()=>handleToggle(index)}>{todo.text}</span>
              <button onClick={()=>handleDelete(index)}>Delete</button>
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default todo