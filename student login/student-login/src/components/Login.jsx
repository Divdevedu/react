import { useState } from 'react';
import './Login.css'

function Login(){


    const [name,setName]=useState("");
    const [pass,setPass]=useState("");

    function handlename(e){
        setName(e.target.value);
    }
    function handlepass(e){
        setPass(e.target.value);
    }

    function submit(){
        alert("submit")
    }
    return(<>
    
    <div className="main">
        <div className="text">

            <div className="logo">
                EduNXT
            </div>

            <div className="welcome">
                Hello,
                <p>Welcome</p>
            </div>

            <p className="welcome-mess">Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, quo.</p>

            <button className="view-more">View More</button>
        </div>


        <div className="form">

            

           <div className="form-elements">
             <input type="text"
            placeholder='Username'
            onChange={handlename}
            value={name} /> <br />

            <input type="text"
            placeholder='Password'
            onChange={handlepass}
            value={pass} />

            <br />
            <h6>Forgot Password</h6>

            <button onClick={submit}>Log In</button>
           </div>




        </div>
    </div>
    
    </>)
}

export default Login;