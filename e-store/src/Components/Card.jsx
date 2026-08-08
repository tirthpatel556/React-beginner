import React from 'react'
import axios from 'axios'

const Card = ({items}) => {

  const handleSubmit = async () =>{
    try {
        const response = await axios.post('http://localhost:3000/api/cart/add',{
          productId: items._id,
          quantity: 1,
          userId: localStorage.getItem("userId")
        })
        console.log(response.data)
        alert(response.data.message)
    } 
    catch (err) {
      console.log(err)
    }
  }
  return (
      <div className="card">
        <img width={200} height={300} src={`http://localhost:3000/uploads/${items.image}`} className="card-img-top" alt="Card image cap" />
        <div className="card-body">
          <h5 className="card-title">{items.name}</h5>
          <p className="card-text">{items.description}</p>
          <p className="card-text">Rs {items.price}</p>
          <button onClick={handleSubmit} className="btn btn-primary">Add to Cart</button>
        </div>
      </div>
  )
}

export default Card