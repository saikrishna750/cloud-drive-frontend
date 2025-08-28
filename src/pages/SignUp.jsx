import { useState , useEffect } from 'react'
import Cookies from 'js-cookie'
import { useNavigate, Navigate } from 'react-router-dom'
import { API_BASE_URL } from "../../config";
  
const SignUp = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const navigate = useNavigate();

  const onChangeName = (event) => {
    setName(event.target.value)
  }

  const onChangeEmail = (event) => {
    setEmail(event.target.value)
  }

  const onChangePassword = (event) => {
    setPassword(event.target.value)
  }

  const verifyUserRegistration = async (e) => {
    e.preventDefault() 
    setName("")
    setEmail("")
    setPassword("")
    try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        credentials: 'include',
        body:JSON.stringify({email,password,name})
        })
        const data = await response.json()
        if (response.ok){
            navigate('/login', { replace: true })
        }
        else {
            throw new Error(`server error: ${response.status}`)
        } 
        }
    catch (error) {
        console.log('error during fetch:' , error)
        }
    }

  return (
    <div>
      <h1>Sign Up Page</h1>
     <div className='flex flex-col justify-center items-center h-screen'>
        <h1>Registration</h1>
        <form onSubmit={verifyUserRegistration} >
          <div>
            <input value={name} className='border mb-5 p-1' type="text" onChange={onChangeName} placeholder='Enter Name'/>
            <br/>
            <input value={email} className='border mb-5  p-1' type="text" onChange={onChangeEmail} placeholder='Enter Email'/>
            <br/>
            <input value={password} className='border mb-5 p-1' type="password" onChange={onChangePassword} placeholder='Enter Password'/>
            <br/>
            <button type="submit" className='bg-blue-500  hover:scale-105 btn text-center text-white ml-3 px-6 pt-2 pb-1 rounded-sm font-meidum'> signup </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;