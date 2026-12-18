import{useContext,createContext} from "react"

export const UserConetxt=createContext({
    user:null,
    updateUser:()=>{}
})

export const useUser=()=>{
    return useContext(UserConetxt)
}

export const UserProvider=UserConetxt.Provider