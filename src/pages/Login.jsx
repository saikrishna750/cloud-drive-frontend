import { useState , useEffect } from 'react'
import Cookies from 'js-cookie'
import { useNavigate, Navigate } from 'react-router-dom'
import { API_BASE_URL } from "../../config";

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate();

  const onChangeEmail = (event) => {
    setEmail(event.target.value)
  }

  const onChangePassword = (event) => {
    setPassword(event.target.value)
  }

  const verifyUserLogin = async (e) => {
    e.preventDefault()
    setEmail("")
    setPassword("")
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signin`,{
      method: "POST",
      headers: {"Content-Type": "application/json"},
      credentials: 'include',
      body:JSON.stringify({email,password})
      })
      const data = await response.json()
      if (response.ok){
          Cookies.set('access_token', data.token, { expires: 7 })
          navigate('/', { replace: true })
        }
      else {
          throw new Error(`server error: ${response.status}`)
        } 
      }
    catch (error) {
      console.log('error during fetch:' , error)
      }
    }

    const accessToken = Cookies.get("access_token")
    if (accessToken !== undefined){
      return <Navigate to="/" replace />
    } 

    const userRegistration = () => {
      navigate('/signup')
    }
    
  return (
    <>
      <div className='flex flex-col justify-center items-center h-screen'>
        <h1>Login</h1>
        <form onSubmit={verifyUserLogin} >
          <div>
            <input value={email} className='border mb-5 mt-2 p-1' type="text" onChange={onChangeEmail} placeholder='enter email'/>
            <br/>
            <input value={password} className='border mb-5 p-1' type="password" onChange={onChangePassword} placeholder='enter password'/>
            <br/>
            <button type="submit" className='bg-blue-500  hover:scale-105 btn text-center text-white ml-3 px-6 pt-2 pb-1 rounded-sm font-meidum'> login </button>
          </div>
        </form>
        <p>Don't have account</p>
        <button onClick={userRegistration}>Register</button>
      </div>
      
    </>
  )
}

export default Login