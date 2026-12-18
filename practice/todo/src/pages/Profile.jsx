import React from 'react'
import { useUser } from '../context/UpdateUserContext.js'


const Profile = () => {
    const{user}=useUser()
  return (
    
    <div>
        <div>
           {
            user?<div>
                 <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.bio}</p>
            </div>:<h1>Create profile</h1>
            
           }
        </div>
    </div>
  )
}

export default Profile