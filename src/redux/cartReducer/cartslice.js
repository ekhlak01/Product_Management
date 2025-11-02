import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"





const API_URL = "http://localhost:5000"

export const cartpost = createAsyncThunk("cart/cartpost", async (senddata) => {
    const responce = await axios.post(`${API_URL}/cart`, senddata)
    return responce.data
})


export const fetchcart = createAsyncThunk("cart/fetchcart", async () => {
    const responce = await axios.get(`${API_URL}/cart`)
    return responce.data.map((item) => ({ ...item, quantity: 1 }));
})

export const deletecart = createAsyncThunk("cart/deletecart", async (id) => {
    await axios.delete(`${API_URL}/cart/${id}`);
    return id;
});

const cartslice = createSlice({
    name: "cart",
    initialState: { cart: [], loading: false, error: true, count: 0 },
    reducers: {
        increment: (state, action) => {
            const item = state.cart.find((p) => p.id === action.payload);
            if (item) {
                item.quantity += 1;
            }
        },
        decrement: (state, action) => {
            const item = state.cart.find((p) => p.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        },
        clearcart: (state) => {
            state.cart = [];
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(cartpost.pending, (state, action) => {
                state.loading = true
            })
            .addCase(cartpost.fulfilled, (state, action) => {
                state.loading = false
                state.cart.push(action.payload)

            })
            .addCase(cartpost.rejected, (state, action) => {
                state.error = action.error.message
                state.loading = false
            })


            .addCase(fetchcart.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchcart.fulfilled, (state, action) => {
                state.cart = action.payload;
                state.loading = false;
            })
            .addCase(fetchcart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            .addCase(deletecart.fulfilled, (state, action) => {
                state.cart = state.cart.filter((item) => item.id !== action.payload);
            })


    }

})

export const { increment, decrement,clearcart} = cartslice.actions

export default cartslice.reducer