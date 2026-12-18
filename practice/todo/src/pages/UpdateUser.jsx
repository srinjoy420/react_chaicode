import React from 'react'
import { useUser } from '../context/UpdateUserContext.js'
import { useState } from 'react'


const UpdateUser = () => {
    const{user,updateUser}=useUser
    const[name,setName]=useState("")
    const[email,setEmail]=useState('')
    const[bio,setBio]=useState('')
    const handleSUbmit=(e)=>{
        e.preventDefault()
        updateUser({name,email,bio})
        alert(user ? "update":"create")

    }
  return (
    <div>
        {user ? <p>Update User</p> :<p>Cretae user</p>}
        <form onSubmit={handleSUbmit}>
            <input
            type='text'
            value={name}
            onChange={(e)=>setName(e.target.value)}/>
             <input
            type='email'
            value={email}
            onChange={(e)=>setEmail(e.target.value)}/>
             <input
            type='text'
            value={bio}
            onChange={(e)=>setBio(e.target.value)}/>
            <button type='submit'>
                {user? "update":"create"}
            </button>

        </form>
        
    </div>
  )
}

export default UpdateUser