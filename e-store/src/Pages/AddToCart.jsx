import React, { useEffect, useState } from 'react'
import CartCard from '../Components/CartCard';
import axios from 'axios';

const AddToCart = () => {
  const [productList, setProductList] = useState([])

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/cart/all")
      console.log(response.data)

      if (response.data.items.length > 0) {
        setProductList(response.data.items[0].items)
      }
    }
    catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const subtotal = productList.reduce((total, item) => {
    return total + item.productId.price * item.quantity;
  }, 0);


  return (
    <div className='container mt-4'>
      <div className="row">
        {
          <div className="row">


            <div className="col-lg-8">

              {productList.map((items) => (
                <CartCard
                  key={items._id}
                  item={items}
                  productList={productList}
                  setProductList={setProductList}
                  fetchProducts={fetchProducts}
                />
              ))}

            </div>

            <div className="col-lg-4">

              <div className="card shadow-sm border-0 p-4 sticky-top">

                <h5 className="fw-bold text-secondary">
                  PRICE DETAILS
                </h5>

                <hr />

                <div className="d-flex justify-content-between mb-2">
                  <span>Price ({productList.length} items)</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Discount</span>
                  <span className="text-success">
                    {/* - ₹0 */}
                  </span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery Charges</span>
                  <span className="text-success">
                    FREE
                  </span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fs-5 fw-bold">
                  <span>Total Amount</span>
                  <span>
                    ₹{subtotal.toLocaleString()}
                  </span>
                </div>

                <hr />

                <p className="text-success fw-semibold mb-3">
                  {/* You will save ₹0 on this order. */}
                </p>

                <button className="btn btn-warning w-100 py-2 fw-bold">
                  PLACE ORDER
                </button>

              </div>

            </div>

          </div>
        }
      </div>
    </div>
  )
}

export default AddToCart