import React from 'react'
import axios from 'axios';


const CartCard = ({ item, productList, setProductList, fetchProducts }) => {

    const handleRemove = async () => {

        try {
            const response = await axios.put(`http://localhost:3000/api/cart/delete/${item.productId._id}`,
                {
                    userId: localStorage.getItem("userId")
                }
            );
            fetchProducts()
        }
        catch (err) {

            console.log(err);
        }
    };

        const handleAdd = async () => {

        try {
            const response = await axios.post(`http://localhost:3000/api/cart/add`,
                {
                    productId: item.productId._id,
                    quantity: 1,
                    userId: localStorage.getItem("userId")
                }
            );
            fetchProducts()
        }
        catch (err) {

            console.log(err);
        }
    };

    return (

        <div className="card shadow-sm border-0 mb-3 p-3">
            <div className="row align-items-center">

                <div className="col-3 text-center">
                    <img
                        src={`http://localhost:3000/uploads/${item.productId.image}`}
                        className="img-fluid rounded"
                        style={{
                            height: "150px",
                            objectFit: "cover"
                        }}
                        alt={item.productId.name}
                    />
                </div>


                <div className="col-6">

                    <h5 className="fw-bold mb-2">
                        {item.productId.name}
                    </h5>

                    <p className="text-muted mb-2">
                        {item.productId.description}
                    </p>

                    <h4 className="text-success fw-bold">
                        ₹{item.productId.price}
                    </h4>

                    <small className="text-success">
                        In Stock
                    </small>

                </div>

                <div className="col-3 text-center">

                    <div className="d-flex justify-content-center align-items-center gap-2 mb-3">

                        <button onClick={handleRemove} className="btn btn-outline-danger">
                            -
                        </button>

                        <span className="fw-bold fs-5">
                            {item.quantity}
                        </span>

                        <button onClick={handleAdd} className="btn btn-outline-success">
                            +
                        </button>

                    </div>

                    <button onClick={handleRemove} className="btn btn-danger btn-sm">
                        Remove
                    </button>

                </div>

            </div>
        </div>

    )
}

export default CartCard