import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { oneproduct } from "../../redux/productreducer/productslice";
import { PRODUCT_DETAILS_TEXT } from "../../constant/ProductDetailsText"; 

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { onedata, loading, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(oneproduct(id));
  }, [dispatch, id]);

  if (loading) return <h3>{PRODUCT_DETAILS_TEXT.loading}</h3>;
  if (error)
    return (
      <h3>
        {PRODUCT_DETAILS_TEXT.errorPrefix} {error}
      </h3>
    );

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card p-4 shadow-lg border-0" style={{ width: "28rem" }}>
        <img
          src={onedata.image}
          alt={onedata.title}
          className="card-img-top rounded mb-3"
          style={{ height: "250px", objectFit: "contain" }}
        />
        <div className="card-body text-center">
          <h4 className="card-title text-primary mb-2">{onedata.title}</h4>
          <h5 className="text-success mb-3">₹{onedata.price}</h5>
          <p className="text-muted mb-2">
            <strong>{PRODUCT_DETAILS_TEXT.categoryLabel}</strong>{" "}
            {onedata.catageory}
          </p>
          <p className="card-text small">{onedata.description}</p>

          <Link to="/product" className="btn btn-primary w-100 mt-4">
            {PRODUCT_DETAILS_TEXT.backButton}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
