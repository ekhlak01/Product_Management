import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchoption, fetchproduct } from "../../redux/productreducer/productslice";
import { Link, useNavigate } from "react-router-dom";
import { cartpost } from "../../redux/cartReducer/cartslice";
import { PRODUCT_TEXT } from "../../constant/ProductText"

const Product = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { product, loading, error } = useSelector((state) => state.product);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchproduct());
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchoption(search));
    }, 1000);
    return () => clearTimeout(timer);
  }, [search, dispatch]);

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>Error: {error}</h1>;

  return (
    <>
      <div className="text-center my-4">
        <h3 className="fw-bold text-primary mb-3 fst-italic">
          {PRODUCT_TEXT.HEADING}
        </h3>
        <p className="text-muted mb-4">{PRODUCT_TEXT.SUB_HEADING}</p>

        <div className="d-flex justify-content-center mb-3 gap-3">
          <input
            type="text"
            placeholder={PRODUCT_TEXT.SEARCH_PLACEHOLDER}
            className="form-control shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "400px",
              borderRadius: "30px",
              padding: "10px 18px",
              border: "1px solid #dee2e6",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) =>
              (e.target.style.boxShadow = "0 0 8px rgba(13,110,253,0.3)")
            }
            onBlur={(e) =>
              (e.target.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)")
            }
          />

          <div
            className="badge bg-light text-dark shadow-sm p-2 px-4"
            style={{
              borderRadius: "20px",
              fontSize: "15px",
              fontWeight: "500",
              border: "1px solid #dee2e6",
            }}
          >
            {PRODUCT_TEXT.TOTAL_PRODUCTS_LABEL}{" "}
            <span className="text-primary fw-semibold">{product.length}</span>
          </div>
        </div>
      </div>

      <div className="container">
        {product.length === 0 ? (
          <h5 className="text-center text-muted mt-5">
            {PRODUCT_TEXT.NO_PRODUCTS_FOUND}
          </h5>
        ) : (
          <div className="row justify-content-center">
            {product.map((data) => (
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={data.id}>
                <div
                  className="card h-100 border-0 shadow-sm text-center p-2"
                  style={{
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 20px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 10px rgba(0,0,0,0.08)";
                  }}
                >
                  <img
                    src={data.image}
                    alt={data.title}
                    className="card-img-top mx-auto p-3"
                    style={{
                      height: "220px",
                      objectFit: "contain",
                      backgroundColor: "#f8f9fa",
                      borderRadius: "10px",
                    }}
                  />

                  <div className="card-body">
                    <h6 className="card-title fw-bold text-dark mb-2">
                      {data.title}
                    </h6>
                    <p className="text-muted small mb-1">
                      Category:{" "}
                      <span className="fw-semibold text-secondary">
                        {data.catageory}
                      </span>
                    </p>
                    <p className="text-success fw-bold fs-5 mb-2">
                      ₹{data.price}
                    </p>
                    <p
                      className="card-text text-secondary small"
                      style={{
                        height: "45px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {data.description}
                    </p>
                  </div>

                  <div className="card-footer bg-white border-0 d-flex justify-content-center gap-2 pb-3">
                    <button
                      className="btn btn-outline-success btn-sm px-3"
                      onClick={() => {
                        dispatch(
                          cartpost({
                            id: data.id,
                            title: data.title,
                            price: data.price,
                            image: data.image,
                            catageory: data.catageory,
                            description: data.description,
                            quantity: 1,
                          })
                        );
                        alert(PRODUCT_TEXT.ALERT_ADDED);
                        navigate("/cart");
                      }}
                    >
                      <i className="bi bi-cart-plus me-1"></i>{" "}
                      {PRODUCT_TEXT.ADD_TO_CART}
                    </button>

                    <Link
                      to={`/product/${data.id}`}
                      className="btn btn-primary btn-sm px-3"
                    >
                      <i className="bi bi-eye me-1"></i>{" "}
                      {PRODUCT_TEXT.VIEW_DETAILS}
                    </Link>

                    <Link
                      to={`/product/edit/${data.id}`}
                      className="btn btn-warning btn-sm px-3"
                    >
                      <i className="bi bi-pencil-square me-1"></i>{" "}
                      {PRODUCT_TEXT.EDIT_PRODUCT}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Product;
