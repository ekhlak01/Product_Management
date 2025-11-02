import React from "react";
import { Link } from "react-router-dom";


const HomePage = () => {

  

  return (
    <>
     <div className="container my-5">
     
      <section className="text-center mb-5">
        <h1 className="fw-bold text-primary">Welcome to ElectroShop</h1>
        <p className="lead text-muted mt-3">
          Your one-stop destination for all electronic gadgets, accessories, and
          smart home devices.
        </p>
        <button className="btn btn-warning mt-3 px-4"><Link to="/product">Shop Now</Link></button>
      </section>

     
      <section className="mb-5">
        <h3 className="fw-semibold text-center mb-3">About Us</h3>
        <p className="text-center">
          ElectroShop is dedicated to providing top-quality electronics at
          affordable prices. Whether you're upgrading your laptop, looking for a
          new smartphone, or setting up a smart home — we’ve got you covered!
        </p>
      </section>

      
      <section className="row text-center mb-5">
        <div className="col-md-4 mb-3">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="fw-bold">Wide Range</h5>
            <p>Find the latest devices across multiple categories.</p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="fw-bold">Affordable Prices</h5>
            <p>Enjoy high-quality products without breaking the bank.</p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="fw-bold">Fast Delivery</h5>
            <p>Get your gadgets delivered quickly and safely.</p>
          </div>
        </div>
      </section>

      
      
    </div>
    </>
  );
};

export default HomePage;
