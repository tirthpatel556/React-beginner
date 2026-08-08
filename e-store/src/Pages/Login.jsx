import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const[email, setEmail] = useState('')
  const[password, setPassword] = useState('') 
  const navigate = useNavigate()  

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(email, password)
    try {
      const response = await axios.post('http://localhost:3000/login', {
        email,
        password
      })
      console.log(response.data)
      alert(response.data.message)
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('userId', response.data.userId)
      localStorage.setItem('name', response.data.name)
      localStorage.setItem('email', response.data.email)
      localStorage.setItem('phone', response.data.phone)
      localStorage.setItem('role', response.data.role)
      navigate('/')  
    } catch (err) {
      console.log(err)
      alert(err.response.data.message)
    }
  }
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h1 className='text-center mt-5'>Login</h1>
            <form onSubmit = {handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input onChange = { (e) => setEmail(e.target.value)} type="email" className="form-control" />
                <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input onChange = { (e) => setPassword(e.target.value)} type="password" className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login