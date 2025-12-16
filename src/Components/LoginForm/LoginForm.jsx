import React, {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { login as storeLogin } from '../../Store/authSlice'
import authService from '../../Appwrite/authentication'
import {Button, Input, Logo} from "../index"
import { useDispatch } from 'react-redux'
import {useForm} from "react-hook-form"

function LoginForm() {


  const [error, setError] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {register, handleSubmit} = useForm();

  const login = async (data) => {
    // console.log("Login confirm", data)
    setError("");
    try {
      const responce = await authService.logIn({...data});
      if(responce){
        const userData = await authService.getCurrentUser();

        if(userData) {
          dispatch(storeLogin({userData}));
          navigate("/")
        }
      }
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className='flex items-center justify-center w-full'>
      <div className='mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10'>
        <div className='mb-2 flex justify-center'>
          <span className='inline-block w-full max-w-[100px]'>
            <Logo width='100%'></Logo>
          </span>
        </div>
        <h2 className='text-center text-2xl font-bold leading-tight'>
          Sign in to your account
        </h2>
        <p className='mt-2 text-center text-base text-black/60'>
          Don&apos;t have any account?&nbsp;
          <Link to="/singup"
          className='font-medium text-primary transition-all duration-200 hover:underline'>
            Sign Up
          </Link>
        </p>

        {error && 
        <p className='text-red-600 mt-8 text-center'>
          {error}
        </p>}

          <form onSubmit={handleSubmit(login)}
          className='mt-8'>
            {/* email */}
            <Input
            label = "Email"
            type = "email"
            placeholder = "Enter your email"
            {...register("email",{
              required: true,
                validate: {
                  matchPattern: (value) =>
                    /([\w\.\-_]+)?\w+@[\w-_]+(\.\w+){1,}/.test(value)
                    || "Enter valid email"
                }

            })}
            />

            <div className='mt-4'></div>
            {/* password */}
            <Input
            label = "Password"
            type = "password"
            placeholder = "Enter Your Password"
            {...register("password",{
              required: true,
            })}
            />
            <Button
            text="Login"
            type='submit'></Button>
          </form>

      </div>
    </div>
  )
}

export default LoginForm