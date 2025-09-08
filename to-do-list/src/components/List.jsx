import './List.css'
import { use, useState, useTransition } from 'react';
function List(){

    const [task,setTask]=useState([]);

    const [input,setInput]=useState("");


    function handletask(e){
        setInput(e.target.value);
    }

    function addtask(){

        setTask([...task,input]);
        setInput("");


        console.log(task);
    }

    return(<>

    <div className="main">
        <input type="text"
        placeholder='Enter the task' 
        
        value={input}
        onChange={handletask}
        />

        <br />
        <button className='add' onClick={addtask}>Add</button>
        <button className='clr'>Clear</button>


        <div className="list">
            <ul>
        {task.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
        </div>

    </div>
    
    </>);
}

export default List;
