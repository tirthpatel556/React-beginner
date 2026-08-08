import React, { useEffect, useState } from 'react'
import Card from '../Components/Card';
import axios from 'axios';

const Shop = () => {
  const [productList, setProductList] = useState([])

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/products/all")
      console.log(response.data.products)
      setProductList(response.data.products)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])
  
  return (
    <div className='container'>
      <div className="row col-12 mt-5">
        {
          productList.map((items) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={items._id}>
              <Card items={items} />
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Shop