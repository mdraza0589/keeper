import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearUserState } from "../../store/common/user";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../../../server/user-api";

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, success } = useSelector((state) => state.user);

    const [form, setForm] = useState({ name: "", email: "", password: "" });

    const toggleForm = () => {
        dispatch(clearUserState());
        setIsLogin(!isLogin);
        setForm({ name: "", email: "", password: "" });
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        isLogin ? dispatch(loginUser(form)) : dispatch(registerUser(form));
    };

    useEffect(() => {
        if (success && isLogin) {
            navigate("/");
        }
    }, [success, isLogin, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    {isLogin ? "Login" : "Create Account"}
                </h2>

                {error && <p className="text-red-500 text-center mb-2">{error}</p>}
                {success && !isLogin && <p className="text-green-500 text-center">Account Created 🎉</p>}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {!isLogin && (
                        <input
                            name="name"
                            onChange={handleChange}
                            value={form.name}
                            type="text"
                            placeholder="Name"
                            className="w-full border rounded-lg px-3 py-2"
                        />
                    )}

                    <input
                        name="email"
                        onChange={handleChange}
                        value={form.email}
                        type="email"
                        placeholder="Email"
                        className="w-full border rounded-lg px-3 py-2"
                    />

                    <input
                        name="password"
                        onChange={handleChange}
                        value={form.password}
                        type="password"
                        placeholder="Password"
                        className="w-full border rounded-lg px-3 py-2"
                    />

                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
                        {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
                    </button>
                </form>

                <p className="text-center mt-4">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                    <button onClick={toggleForm} className="text-blue-600 underline">
                        {isLogin ? "Sign Up" : "Login"}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default AuthPage;
