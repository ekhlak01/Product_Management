import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { decrement, deletecart, fetchcart, increment, clearcart } from "../../redux/cartReducer/cartslice";
import Button from "../../common/Button";
import { CART_TEXT } from "../../constant/CardText"; 

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, loading, error } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchcart());
  }, [dispatch]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary fw-bold mb-4 text-decoration-underline fst-italic">
        {CART_TEXT.heading}
      </h2>

      <div className="d-flex justify-content-center flex-wrap gap-3 mb-4">
        <span className="badge bg-light text-dark border shadow-sm p-3 rounded-pill">
          {CART_TEXT.totalProductsLabel}{" "}
          <span className="text-primary fw-bold">{totalItems}</span>
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-5 text-muted mb-3">{CART_TEXT.emptyMessage}</p>
          <Link to="/product" className="btn btn-outline-primary px-4">
            {CART_TEXT.goToShop}
          </Link>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {cart.map((item) => (
              <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center">
                <div
                  className="card shadow-sm border-0 text-center p-3 h-100"
                  style={{
                    borderRadius: "15px",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="card-img-top p-3 rounded bg-light"
                    style={{ height: "200px", objectFit: "contain" }}
                  />

                  <div className="card-body">
                    <h6 className="card-title text-dark fw-bold text-truncate">
                      {item.title}
                    </h6>

                    <div className="d-flex justify-content-center align-items-center mb-3">
                      <Button
                        variant="outline-danger"
                        size="sm"
                        text={CART_TEXT.decrement}
                        color="danger"
                        onClick={() => dispatch(decrement(item.id))}
                      />
                      <span className="mx-3 fw-semibold">{item.quantity}</span>
                      <Button
                        text={CART_TEXT.increment}
                        variant="increment"
                        color="primary"
                        onClick={() => dispatch(increment(item.id))}
                      />
                    </div>

                    <div className="d-flex justify-content-center gap-2">
                      <Button
                        text={CART_TEXT.delete}
                        variant="delete"
                        icon="trash"
                        color="danger"
                        onClick={() => dispatch(deletecart(item.id))}
                      />
                      <Button
                        text={CART_TEXT.buyNow}
                        variant="buy"
                        icon="bag-check"
                        onClick={() => alert(CART_TEXT.proceedAlert)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5 d-flex flex-wrap justify-content-center gap-3">
            <Button
              text={CART_TEXT.clearCart}
              variant="clear"
              icon="trash3"
              color="danger"
              onClick={() => dispatch(clearcart())}
            />
            <Link to="/product">
              <Button
                text={CART_TEXT.backToShop}
                variant="back"
                icon="arrow-left"
                color="primary"
                onClick={() => navigate("/product")}
              />
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
