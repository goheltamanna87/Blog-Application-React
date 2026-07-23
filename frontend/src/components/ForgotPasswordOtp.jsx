import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css';
import { forgotPasswordOtp } from '../api/AuthApi';


const ForgotPasswordOtp = () => {
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const validateForm = () => {
        let currentErrors = {};
        let isValid = true;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.trim()) {
            currentErrors.email = 'Email is required.';
            isValid = false;
        } else if (!emailRegex.test(email)) {
            currentErrors.email = 'Please enter a valid email address.';
            isValid = false;
        }

        setErrors(currentErrors);
        return isValid;
    };


    const handleSendOtp = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        try {
            const response = await forgotPasswordOtp(email.trim());

            if (response.status === 200 || response.status === 201) {

                const successMessage = response.data?.message || `OTP sent successfully to: ${email.trim()}`;
                alert(successMessage);
                navigate('/ForgotPassword');
            }

        } catch (error) {
            console.error("Forgot Password Error:", error);

            if (error.response && error.response.data) {
                const errorMessage = error.response.data.message || "Something went wrong.";
                alert(errorMessage);
            } else {
                alert("Server connection failed. Please try again later.");
            }
        }
    };
    return (
        <div className="login-page-wrapper">
            <div className="container-fluid">
                <div className="row justify-content-center">

                    <div className="col-12 col-sm-9 col-md-6 col-lg-5 col-xl-4">

                        <div className="card shadow p-4 rounded-4 bg-light login-form">
                            <h4 className="text-center fw-bold mb-4 text-primary">OTP Verification</h4>

                            <form onSubmit={handleSendOtp} noValidate>
                                <div className="mb-4 position-relative">
                                    <label htmlFor="email" className="form-label fw-semibold">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className={`form-control text-muted ${errors.email ? 'is-invalid' : ''}`}
                                        placeholder="user@example.com"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setErrors((prev) => ({ ...prev, email: '' }));
                                        }}
                                    />
                                    {errors.email && (

                                        <div
                                            className="invalid-feedback fw-semibold position-absolute"
                                            style={{
                                                top: '100%',
                                                left: '2px',
                                                marginTop: '2px'
                                            }}
                                        >
                                            {errors.email}
                                        </div>
                                    )}
                                </div>


                                <div className="mt-4">
                                    <button type="submit" className="btn btn-primary w-100 fw-bold shadow-sm">
                                        Send OTP
                                    </button>
                                </div>

                                <div className="text-center mt-3">
                                    <p className="mb-0 text-muted small">Remembered your password?</p>
                                    <Link to="/" className="fw-bold text-decoration-none text-primary">
                                        Login Here
                                    </Link>
                                </div>
                            </form>


                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgotPasswordOtp
