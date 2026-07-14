import React, { useEffect, useState } from 'react'
import Card from '../Components/Card';
import axios from 'axios';

const Shop = () => {
  const [productList, setProductList] = useState([])

  const fetchProducts = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products")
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
          productList.map((items) =>(
            <div className="col-3 mb-4" key={items.id}>
              <Card items={items} />
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Shop