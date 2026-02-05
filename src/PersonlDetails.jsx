import {useState} from "react";
import Summary from './Summary';



export default function PersonalDetails (){
     const [fullname,setFullname]=useState("");
    const [birthday,setBirthday]=useState("");
    const [age,setAge]=useState("");
    const resetlahat=()=>{
        setFullname("");
        setBirthday("");
        setAge("");
    }

    return(
        <div>
        <h2>Who am I</h2>
        <label>Fullname</label>

        <input type="text" placeholder="Enter your Full Name"
        value= {fullname}
        onChange={(event)=>setFullname(event.target.value)}
        />
         <br/><label>Birthdate</label>
        <input type="date" placeholder="Enter your Birthday"
        value= {birthday}
        onChange={(event)=>setBirthday(event.target.value)}
        />

        <br/><label>Age</label>
        <input type="number" placeholder="Enter your Age"
        value= {age}
        onChange={(event)=>setAge(event.target.value)}
        />


       <button onClick = {resetlahat}>RESET</button>


       <Summary fullname={fullname} birthday={birthday} age={age}/>
        </div>
    )
}