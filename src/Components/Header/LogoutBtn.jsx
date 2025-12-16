import React, { use } from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../Appwrite/authentication';
import {logout} from "./../../Store/authSlice"

function LogoutBtn() {
    
    const dispatch = useDispatch();

    const handleLogout = () => {
        authService.logOut()
        .then(() => dispatch(logout()))
        .catch((error) => console.log("LogoOut Button :: Error :: ",error))
    }

  return (
    <button
    className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
    onClick={() => handleLogout()}>
        Logout
    </button>
  )
}

export default LogoutBtn