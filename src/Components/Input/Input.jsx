import React,{useId} from 'react'
import { forwardRef } from 'react'  //forward reference

const Input = forwardRef( ({
    label,
    type = "text",
    className = "",
    name,
    ...props
}, ref) => {

    const id = useId()
    return (
        <div className='w-full text-gray-600'>
            {label && <label
            className='inline-block mb-2 pl-1'
            htmlFor={id}>
                {label}:
            </label>}
            <input 
            type={type}
            name={name}
            id={id}
            className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border
            border-gray-200 w-full ${className}`} 
            ref={ref}
            {...props}/>
        </div>
    )
})

export default Input