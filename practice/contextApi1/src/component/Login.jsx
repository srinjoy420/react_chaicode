import React, { useState,useContext } from 'react'
import { UserContext } from '../context/UserContext'


const Login = () => {
    const[userName,setUserName]=useState('')
    const[email,setEmail]=useState('')
    const{setUser}=useContext(UserContext)
    const handelSubmit=(e)=>{
        e.preventDefault()
        setUser({userName,email})

    }
  return (
    <div>
        <h1>Login</h1>
        <input  placeholder='enter your name' value={userName} onChange={(e)=>setUserName(e.target.value)}/>
        <input type='email'  placeholder='enter your name' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <button onClick={handelSubmit}>Submit</button>

    </div>
  )
}

export default Login