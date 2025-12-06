import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./product-view/product-slice";

export const store = configureStore({
  reducer: {
    products: productReducer,
  },
});

