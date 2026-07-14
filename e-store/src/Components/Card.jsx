import React from 'react'

const Card = ({items}) => {
  return (
      <div className="card h-100" style={{width: "18rem"}}>
        <img width={200} height={300} src={items.images} className="card-img-top" alt="Card image cap" />
        <div className="card-body">
          <h5 className="card-title">{items.title}</h5>
          <p className="card-text">{items.description}</p>
          <p className="card-text">${items.price}</p>
          <a href="#" className="btn btn-primary">Add to Cart</a>
        </div>
      </div>
  )
}

export default Card