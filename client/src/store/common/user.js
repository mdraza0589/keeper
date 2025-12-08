import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser, logoutUser } from "../../../server/user-api"; // ← make sure the path is correct

const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
        loading: false,
        error: null,
        success: false,
        token: localStorage.getItem("token") || null,
    },

    reducers: {
        clearUserState: (state) => {
            state.error = null;
            state.success = false;
        },

        // client-side logout (without backend)
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem("token");
        },
    },

    extraReducers: (builder) => {
        builder

            // 🚀 REGISTER USER
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.user = action.payload.user;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // 🚀 LOGIN USER
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.user = action.payload.user;
                state.token = action.payload.token;

                localStorage.setItem("token", action.payload.token);
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // 🚀 LOGOUT USER (Backend Logout)
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.success = false;
                state.error = null;

                localStorage.removeItem("token");
            });
    },
});

export const { clearUserState, logout } = userSlice.actions;
export default userSlice.reducer;
