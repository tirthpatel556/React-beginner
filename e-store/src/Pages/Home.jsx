import ButtonComponent from "../Components/ButtonComponent";

function Home() {
  return (
    <div className="container">
      <div className="row align-items-center">

        <div className="col-lg-6">

          <h1>
            Discover Stylish Fashion For Every Season </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, error quaerat? Asperiores, dolorum aliquam! Quaerat pariatur debitis excepturi deleniti? Facilis unde iusto iste, minus deserunt cupiditate mollitia tempora quisquam fugiat!
          </p>

          <div>
            <button className="btn btn-primary me-2">Shop Now</button>
            <button className="btn btn-outline-primary">Learn More</button>
          </div>
          </div>

          <div className="col-lg-6">
          <img className="img-fluid"
            src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-f-9.webp" alt="Model"/>
            
          </div>
        </div>
      </div>
  );
}

export default Home;


