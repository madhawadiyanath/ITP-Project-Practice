import React,{useState,useEffect}from 'react';
import react from 'react'
import Nav from '../Nav/Nav'

const URL ="http://Localhost:5000/users"
import axios from "axios";//first install axios

const fetchHandler =async()=>{
    return await axios.get (URL).then((res)=>res.data);
}

function Users(){
    const[users,setUsers]=useState();
    useEffect(()=>{
        fetchHandler().then((date)=>setUsers(date,users));

    },[])
    return(
        <div>
            <Nav/>
            <h1>Add User</h1>
            <div>
                {users &&users.map((user,i)=>(
                    <div key={i}>
                        <User user={user}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default User