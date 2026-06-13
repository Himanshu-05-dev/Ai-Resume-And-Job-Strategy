import { useContext } from 'react'
import {login} from '../services/authapi'
import Login from '../pages/Login'
import { AuthContext } from '../auth.context'


export const useAuth = () =>{
    const {user, setUser} = useContext(AuthContext)

    const handleLogin = async({email,password}) =>{
        const response = await Login({email,password})
        setUser(response.data)
    }
}