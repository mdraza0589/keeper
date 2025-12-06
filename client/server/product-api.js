import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/products/";

export const getProductsApi = async () => {
    const res = await axios.get(BASE_URL);
    return res.data.products;
};

// ---- Thunk kept here ----
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (_, { rejectWithValue }) => {
        try {
            return await getProductsApi();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);
