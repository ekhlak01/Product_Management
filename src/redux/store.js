import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../redux/productreducer/productslice"
import cartReducer from "../redux/cartReducer/cartslice"

const store = configureStore({
    reducer:{
       
        product : productReducer,
        cart :  cartReducer
    }
})

export default store