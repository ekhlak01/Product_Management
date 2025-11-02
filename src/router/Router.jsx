import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../component/MainLayout";
import Home from "../component/Home";
import Product from "../component/product/Product";
import Cart from "../component/cart/Cart";
import ProductDetails from "../component/product/ProductDetails";
import AddProduct from "../component/product/AddProduct";
import Edit from "../component/product/Edit";

export const router = createBrowserRouter([
    {
        path : "/",
        element : <MainLayout/>,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:"/product",
                element : <Product/>
            },
            {
                 path:"/product/:id",
                element:<ProductDetails/>
            },
            {
                path:"/cart",
                element:<Cart/>
            },
            {
                path : "/home",
                element:<Home/>
            },
            {
                path : "/addproduct",
                element : <AddProduct/>
            },
            {
                path:"/product/edit/:id",
                element : <Edit/>
            }
            


        ]
    }
])