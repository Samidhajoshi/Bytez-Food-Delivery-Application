import React, { useContext, useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/Storecontext';
import axios from 'axios';

const LoginPopup = ({ setShowLogin }) => {
    const { url, setToken } = useContext(StoreContext);
    const [currState, setCurrState] = useState("Login");
    const [data, setData] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
        setError("");
    };

    const onLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const endpoint = currState === "Login" ? "/api/user/login" : "/api/user/register";
        try {
            const response = await axios.post(url + endpoint, data);
            if (response.data.success) {
                setToken(response.data.token);
                localStorage.setItem("token", response.data.token);
                setShowLogin(false);
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='login-popup'>
            <form className='login-popup-container' onSubmit={onLogin}>
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="close" />
                </div>

                <div className="login-popup-inputs">
                    {currState === "Sign Up" && (
                        <input
                            name="name"
                            type="text"
                            placeholder="Full Name"
                            value={data.name}
                            onChange={onChangeHandler}
                            required
                        />
                    )}
                    <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={data.email}
                        onChange={onChangeHandler}
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={data.password}
                        onChange={onChangeHandler}
                        required
                    />
                </div>

                {error && <p className="login-error">{error}</p>}

                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>I agree to the <span>Terms & Conditions</span></p>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Please wait..." : currState === "Sign Up" ? "Create Account" : "Login"}
                </button>

                {currState === "Login"
                    ? <p className="login-switch">New here? <span onClick={() => setCurrState("Sign Up")}>Create an account</span></p>
                    : <p className="login-switch">Already have an account? <span onClick={() => setCurrState("Login")}>Login</span></p>
                }
            </form>
        </div>
    );
};

export default LoginPopup;
