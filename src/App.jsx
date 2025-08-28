import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import Layout from './components/Layout'
import Profile from './pages/Profile'
import View from './pages/View'

function App() {
  
  return (
    <>
      <Routes>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/login" element={<Login/> }/>
        <Route path='/view' element={<View/>} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
