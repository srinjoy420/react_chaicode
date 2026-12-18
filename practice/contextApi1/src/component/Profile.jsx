import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext.js'


const Profile = () => {
    const{user,setUser}=useContext(UserContext)
    const handleLogout=()=>{
        setUser(null)
    }
  return (
    <div>
        <div>
            {user ? (
                <div>
                    <h1>Welcome {user.userName}</h1>
                    <p>{user.email}</p>
                </div>
            ) : (
                <h1>Please Login First</h1>
            )}
        </div>
        <div>
            <button onClick={handleLogout}>Logout</button>
        </div>
    </div>
  )
}

export default Profile