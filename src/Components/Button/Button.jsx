import React from 'react'

function Button({
    text,
    type = "button",
    bgColor = "bg-blue-600",
    textColor = "white",
    className = "",
    ...props
}) {

  return (
    <div className='flex items-center w-full mt-5'>
      <button
    className={`${className} px-4 py-2 rounded-lg ${bgColor} ${textColor}`}
    type={type}
    {...props}
    >
        {text}
    </button>
    </div>
  )

}

export default Button