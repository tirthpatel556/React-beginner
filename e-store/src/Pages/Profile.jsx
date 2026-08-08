import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Profile = () => {

    const userId = localStorage.getItem('userId')
    const [userData, setUserData] = useState({})
    const fetchUserData = async() => {
        try {
            const response = await axios.get(`http://localhost:3000/api/user/${userId}`)
            console.log(response.data.user)
            setUserData(response.data.user)
        } 
        catch (err) {
            console.log(err)
        }
    }
    useEffect(() => {
        fetchUserData()
    },[])
  return (
    <div className="container">
        <div className="row">
            <div className="col-md-4">
                <div className="card">
                    <div className="card-body">
                        <h5 className="card-title">Name: {userData?.name}</h5>
                        <p className="card-text">E-mail: {userData?.email}</p>
                        <p className="card-text">Phone: {userData?.phone}</p>
                        <p className="card-text">Role: {userData?.role}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Profile