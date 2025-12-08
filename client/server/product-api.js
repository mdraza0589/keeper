import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../utils/axiosInstance";

export const getProductsApi = async () => {
    const res = await axiosInstance.get("/products");
    return res.data.products;
};

// Redux Thunk
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (_, { rejectWithValue }) => {
        try {
            return await getProductsApi();
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);
