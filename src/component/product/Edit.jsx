import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { oneproduct, updateproduct } from "../../redux/productreducer/productslice";

const Edit = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { onedata, loading, error } = useSelector((state) => state.product);


    const [formData, setFormData] = useState({
        title: "",
        price: "",
        image: "",
        catageory: "",
        description: "",
    });


    useEffect(() => {
        dispatch(oneproduct(id));
    }, [dispatch, id]);


    useEffect(() => {
        if (onedata && onedata.id) {
            setFormData({
                title: onedata.title || "",
                price: onedata.price || "",
                image: onedata.image || "",
                catageory: onedata.catageory || "",
                description: onedata.description || "",
                id: onedata.id,
            });
        }
    }, [onedata]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateproduct(formData));
        alert(" Product updated successfully!");
        navigate("/");
    };

    if (loading) return <h3 className="text-center mt-5 text-primary">Loading...</h3>;
    if (error) return <h3 className="text-center mt-5 text-danger">Error: {error}</h3>;

    return (
        <div className="container my-5" style={{ maxWidth: "600px" }}>
            <h3 className="text-center text-primary mb-4 fw-bold"> Edit Product</h3>

            <form
                onSubmit={handleSubmit}
                className="border p-4 rounded shadow-sm bg-light"
            >

                <div className="mb-3">
                    <label className="form-label fw-semibold">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter product title"
                        required
                    />
                </div>


                <div className="mb-3">
                    <label className="form-label fw-semibold">Price </label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter product price"
                        required
                    />
                </div>


                <div className="mb-3">
                    <label className="form-label fw-semibold">Category</label>
                    <input
                        type="text"
                        name="catageory"
                        value={formData.catageory}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter product category"
                        required
                    />
                </div>


                <div className="mb-3">
                    <label className="form-label fw-semibold">Image URL</label>
                    <input
                        type="text"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Paste image link"
                        required
                    />

                </div>


                <div className="mb-3">
                    <label className="form-label fw-semibold">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="form-control"
                        rows="3"
                        placeholder="Enter product description"
                        required
                    ></textarea>
                </div>

                <div className="text-center mt-4">
                    <button type="submit" className="btn btn-success px-4">
                        Save Changes
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary ms-3 px-4"
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Edit;
