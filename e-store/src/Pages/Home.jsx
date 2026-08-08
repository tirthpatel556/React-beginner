import ButtonComponent from "../Components/ButtonComponent";
import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [hello,setHello] = useState([])
  const fetchHome = async () => {
    try {
      const response = await axios.get('http://localhost:3000')
      console.log(response.data)
      setHello(response.data)
    }catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    fetchHome()
  },[])

  const navigate = useNavigate();
   const handleShop = () => {
    navigate('/shop');
  }

     const handleAbout = () => {
    navigate('/about');
  }

  return (
    <div className="container">
      <div className="row align-items-center">
        <div className="col-12 col-md-6">
          <h1>{hello}</h1>

          <h1>
            Discover Stylish Fashion For Every Season </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, error quaerat? Asperiores, dolorum aliquam! Quaerat pariatur debitis excepturi deleniti? Facilis unde iusto iste, minus deserunt cupiditate mollitia tempora quisquam fugiat!
          </p>

          <div>
            <button onClick={handleShop} className="btn btn-primary me-2">Shop Now</button>
            <button onClick={handleAbout} className="btn btn-outline-primary">Learn More</button>
          </div>
          </div>

          <div className="col-12 col-md-6">
          <img className="img-fluid"
            src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-f-9.webp" alt="Model"/>
            
          </div>
        </div>
      </div>
  );
}

export default Home;


