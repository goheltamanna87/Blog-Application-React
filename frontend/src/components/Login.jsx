import React, { useState } from 'react';
import '../styles/Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/AuthApi';


function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
        errors: {}
    });
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setLoginData((prev) => ({
            ...prev,
            [id]: value,
            errors: {
                ...prev.errors,
                [id]: ''
            }
        }));
    };


    // Form validation
    const validateForm = () => {
        let currentErrors = {};
        let isValid = true;

        // email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!loginData.email.trim()) {
            currentErrors.email = 'Email is required.';
            isValid = false;
        } else if (!emailRegex.test(loginData.email)) {
            currentErrors.email = 'Please enter a valid email address.';
            isValid = false;
        }

        // password validation
        if (!loginData.password) {
            currentErrors.password = 'Password is required.';
            isValid = false;
        } else if (loginData.password.length < 6) {
            currentErrors.password = 'Password must be at least 6 characters long.';
            isValid = false;
        }

        setLoginData((prev) => ({ ...prev, errors: currentErrors }));
        return isValid;
    };



    const handleLoginSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {

            try {
                const credentials = {
                    email: loginData.email.trim(),
                    password: loginData.password
                };

                const response = await loginUser(credentials);
                if (response.status === 200 || response.status === 201) {
                    if (response.data && response.data.token) {
                        localStorage.setItem("token", response.data.token);
                    }
                    alert("Login Successful!");
                    navigate('/home');

                }
            } catch (error) {
                console.error("Login Error:", error);

                if (error.response && error.response.data) {
                    const errorMessage = error.response.data.message || "Invalid email or password.";
                    alert(errorMessage);
                } else {
                    alert("Server connection failed. Please try again later.");
                }
            }
        } else {
            console.log("Login validation failed.");
        }
    };


    return (
        <div className="login-page-wrapper">
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-12 col-sm-9 col-md-6 col-lg-5">

                        <div className="login-form card p-4 shadow rounded-4 bg-light">
                            <h2 className="title fw-bold text-center mb-4 text-primary">Blog Application</h2>

                            <form onSubmit={handleLoginSubmit} noValidate>

                                <div className="mb-4 row align-items-center">
                                    <label htmlFor="email" className="form-label col-12 col-sm-4 fw-semibold mb-2 mb-sm-0" autoComplete="username" style={{ fontSize: '18px' }}>
                                        Email
                                    </label>
                                    <div className="col-12 col-sm-8 position-relative mb-2">
                                        <input
                                            type="email"
                                            className={`form-control text-muted ${loginData.errors.email ? 'is-invalid' : ''}`}
                                            id="email"
                                            placeholder="Enter your email"
                                            value={loginData.email}
                                            onChange={handleInputChange}
                                        />
                                        {loginData.errors.email && (
                                            <div className="invalid-feedback fw-semibold position-absolute" style={{ bottom: '-23px', left: '15px' }}>{loginData.errors.email}</div>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-4 row align-items-center">
                                    <label htmlFor="password" className="form-label col-12 col-sm-4 fw-semibold mb-2 mb-sm-0" style={{ fontSize: '18px' }}>
                                        Password
                                    </label>
                                    <div className="col-12 col-sm-8 position-relative mb-2">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            className={`form-control text-muted ${loginData.errors.password ? 'is-invalid' : ''}`}
                                            id="password"
                                            placeholder="Enter your password"
                                            autoComplete="new-password"
                                            value={loginData.password}
                                            onChange={handleInputChange}
                                        />
                                        <span
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="position-absolute text-muted"
                                            style={{
                                                top: '50%',
                                                right: '25px',
                                                transform: 'translateY(-50%)',
                                                cursor: 'pointer',
                                                zIndex: 10
                                            }}
                                        >
                                            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                        </span>
                                        {loginData.errors.password && (
                                            <div className="invalid-feedback fw-semibold position-absolute" style={{ bottom: '-23px', left: '15px' }}>{loginData.errors.password}</div>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-3 text-end">
                                    <Link to="/ForgotPasswordOtp" className="text-decoration-none small">Forgot Password?</Link>
                                </div>

                                <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">Login Now</button>

                                <div className="mb-2">
                                    <p className="text-center mt-3 mb-0 text-muted small">Don't have an account?</p>
                                    <Link to="/SignupOTP" className="text-decoration-none align-items-center justify-content-center d-flex fw-bold text-primary">
                                        Create Account/Sign Up
                                    </Link>
                                </div>

                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;

