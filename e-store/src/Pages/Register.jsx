import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {

  const[name, setName] = useState('')
  const[phone, setPhone] = useState('')
  const[email, setEmail] = useState('')
  const[password, setPassword] = useState('') 
  const navigate = useNavigate()

  const handleSubmit =  async (e) => {
    e.preventDefault()
    console.log(name, phone, email, password)
    try {
      const response = await axios.post('http://localhost:3000/register', {
        name,
        phone,
        email,
        password
      })
      console.log(response.data)
      alert(response.data.message)
      navigate('/login')
    } catch (error) {
      console.log(error)
      alert(error.response.data.message)
    }
  }
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h1 className='text-center mt-5'>Register</h1>
            <form onSubmit = {handleSubmit}>
              <div className="mb-3">
                <label  className="form-label">Full Name</label>
                <input onChange = { (e) => setName(e.target.value)} type="text" className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input onChange = { (e) => setPhone(e.target.value)} type="number" className="form-control" />
              </div>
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

export default Register