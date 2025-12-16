import React, {useState} from 'react'
import { useDispatch } from 'react-redux'
import {Button,Input,Logo} from "../index"
import { useForm } from 'react-hook-form'
import authService from '../../Appwrite/authentication'
import { Link, useNavigate } from 'react-router-dom'
import { login as storeLogin } from '../../Store/authSlice'

function SingUp() {

    const [error, setError] = useState();
    const dispatch = useDispatch();
    const {register, handleSubmit} = useForm();
    const navigate = useNavigate();

    const createAccount = async (data) => {
        setError("");
        try {
            const responce = await authService.createAccount({...data});
            if(responce){
                const userData = await authService.getCurrentUser();
                if(userData) dispatch(storeLogin({userData}));
                navigate("/")
            }
        } catch (error) {
            setError(error.message || "something went wrong");
        }
    }

    return (
    <div className='flex items-center justify-center'>
        <div className='mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10'>
            <div className='mb-2 flex justify-center'>
                <span className='inline-block w-full'>
                    <Logo width='100%'/>
                </span>
            </div>
            <p className='mt-2 text-center text-base text-black/60'>
                Already have an Account?&nbsp;<Link to="/login"
                className='font-medium text-primary transition-all duration-200 hover:underline'>
                    Login
                </Link>
            </p>
            {error && <p className='text-red-600 mt-8 text-center'>{error}</p>}

            <form onSubmit={handleSubmit(createAccount)}>
                <div className='space-y-5'>
                    {/* Username */}
                    <Input 
                    label = "Name: "
                    type="text"
                    placeholder = "Enter your name"
                    {...register("username",{
                        required:true
                    })}
                    />

                    {/* email  */}
                    <Input
                    label = "Email: "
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
                    {/* password */}
                    <Input
                    label = "Password: "
                    type = "password"
                    placeholder = "Enter your password"
                    {...register("password",{
                        required:true
                    })}
                    />

                    <Button
                    className='w-full'
                    type='submit'
                    text='Sign Up'/>
                </div>

            </form>
        </div>
    </div>
    )
}

export default SingUp;