import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/user";

export const registerUser = createAsyncThunk("user/addUser", async (formData, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${BASE_URL}/register`, formData);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || error.message);
    }
});

export const loginUser = createAsyncThunk("user/login", async (formData, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${BASE_URL}/login`, formData);

        if (res.data.token) {
            localStorage.setItem("token", res.data.token);
        }

        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || error.message);
    }
});

export const logoutUser = createAsyncThunk("user/logout", async (_, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${BASE_URL}/logout`);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || error.message);
    }
});
