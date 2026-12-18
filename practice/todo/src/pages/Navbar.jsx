import React from 'react'
import { useUser } from '../context/UpdateUserContext.js'


const Navbar = () => {
    const{user}=useUser()
  return (
    <div>
        <h1>My profile</h1>
        {
            user?<p>
                {user.name}
            </p>:<p>Welcome User</p>
        }
        

    </div>
  )
}

export default Navbar