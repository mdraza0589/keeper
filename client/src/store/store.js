import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./product-view/product-slice";
import userReducer from "./common/user";

export const store = configureStore({
  reducer: {
    products: productReducer,
    user: userReducer,
  },
});
