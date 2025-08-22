import React from 'react'


interface IExtendedInputProps extends React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> {
    label?:string
}

const Input = ({label,className, ...props}: IExtendedInputProps) => {
  return (
    <div className='flex flex-col gap-1'>
        <label className='text-black text-sm pl-1'>
            {label}
        </label>
        <input {...props} className={`${className} bg-white outline-black text-black rounded-md p-2`}/>
    </div>

)
}

export default Input