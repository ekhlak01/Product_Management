// src/components/AddProduct.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addproduct } from "../../redux/productreducer/productslice";


const AddProduct = () => {
    const [data, setdata] = useState({
        title: "",
        price: "",
        catageory: "",
        description: "",
        image: "",
    });

    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.product);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setdata((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.title ||
            !data.price ||
            !data.catageory ||
            !data.description ||
            !data.image
        ) {
            alert("All fields are mandatory!");
            return;
        }
        dispatch(addproduct(data));
        alert("Product submitted successfully!");
        setdata({
            title: "",
            price: "",
            catageory: "",
            description: "",
            image: "",
        });
    };

    return (
        <div className="container mt-5 d-flex justify-content-center">
            <div className="w-50 p-3 border rounded-3 shadow-sm bg-light">
                <h5 className="text-center mb-3">Add Product</h5>

                <form onSubmit={handleSubmit} className="small">
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={data.title}
                            className="form-control form-control-sm"
                            placeholder="Enter Title"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Price</label>
                        <input
                            type="number"
                            name="price"
                            value={data.price}
                            className="form-control form-control-sm"
                            placeholder="Enter Price"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Category</label>
                        <input
                            type="text"
                            name="catageory"
                            value={data.catageory}
                            className="form-control form-control-sm"
                            placeholder="Enter Category"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <input
                            type="text"
                            name="description"
                            value={data.description}
                            className="form-control form-control-sm"
                            placeholder="Enter Description"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Discount</label>
                        <input
                            type="text"
                            readOnly
                            className="form-control form-control-sm"
                            placeholder="You cants enter anything"
                            
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Image URL</label>
                        <input
                            type="text"
                            name="image"
                            value={data.image}
                            className="form-control form-control-sm"
                            placeholder="Enter Image URL"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="text-center">
                        <button
                            type="submit"
                            className="btn btn-sm btn-primary px-3"

                        >
                            Submit
                        </button>
                    </div>

                    {error && <p className="text-danger text-center mt-2">{error}</p>}
                </form>
            </div>
        </div>
    );
};

export default AddProduct;
