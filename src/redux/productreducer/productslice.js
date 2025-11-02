import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const API_URL = "http://localhost:5000/product"

export const fetchproduct = createAsyncThunk("product/fetchproduct", async () => {
    const responce = await axios.get(API_URL)
    return responce.data
})

export const oneproduct = createAsyncThunk("product/oneproduct", async (id) => {
    console.log(id);

    const responce = await axios.get(`${API_URL}/${id}`);
    return responce.data
})

export const addproduct = createAsyncThunk("product/addproduct", async (newproduct) => {
    const response = await axios.post(API_URL, newproduct);
    return response.data
})

export const fetchoption = createAsyncThunk("product/fetchproduct", async (search = "") => {
    const response = await axios.get(API_URL);
    const data = response.data;
    if (search.trim() === "") return data;
    return data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );
}
);


export const updateproduct = createAsyncThunk("product/updateproduct", async (updatedProduct) => {
    const response = await axios.put(`${API_URL}/${updatedProduct.id}`, updatedProduct);
    return response.data;
}
);

const productslice = createSlice({
    name: "product",
    initialState: {
        product: [],
        onedata: {},
        loading: false,
        error: null,
        count: 0
    },
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchproduct.pending, (state, action) => {
                state.loading = true
            })
            .addCase(fetchproduct.fulfilled, (state, action) => {
                state.product = action.payload
                state.loading = false

            })
            .addCase(fetchproduct.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            .addCase(oneproduct.pending, (state, action) => {
                state.loading = true
            })
            .addCase(oneproduct.fulfilled, (state, action) => {
                state.onedata = action.payload
                state.loading = false

            })
            .addCase(oneproduct.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            .addCase(addproduct.pending, (state, action) => {
                state.loading = true
            })
            .addCase(addproduct.fulfilled, (state, action) => {
                state.product.push(action.payload)
                state.loading = false
            })
            .addCase(addproduct.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            .addCase(updateproduct.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateproduct.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.product.findIndex((p) => p.id === action.payload.id);
                if (index !== -1) {
                    state.product[index] = action.payload;
                }

                if (state.onedata?.id === action.payload.id) {
                    state.onedata = action.payload;
                }
            })
            .addCase(updateproduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
})

export default productslice.reducer

