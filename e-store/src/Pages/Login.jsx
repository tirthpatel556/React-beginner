import React from 'react'
import { useState } from 'react'

const Login = () => {

  const[email, setEmail] = useState('')
  const[password, setPassword] = useState('') 

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(email, password)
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