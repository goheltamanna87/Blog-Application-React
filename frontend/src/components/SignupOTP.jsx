import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css';
import { sendOtp } from '../api/AuthApi';
function SignupOTP() {
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    // Handle input change for email
    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        setErrors((prev) => ({
            ...prev,
            email: ''
        }));
    };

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

        if (validateForm()) {

            try {
                const response = await sendOtp(email.trim());

                if (response.status === 200 || response.status === 201) {
                    alert("OTP sent successfully!");
                    navigate('/Register');
                }


            } catch (error) {
                console.error("API Call Error:", error);

                const ErrorMessage = error.response?.data?.message || "Server error. Please try again.";

                setErrors({
                    email: ErrorMessage
                });
            }
        } else {
            console.log("OTP Form validation failed.");
        }
    };

    return (
        <div className="login-page-wrapper">
            <div className="container-fluid">
                <div className="row justify-content-center">

                    <div className="col-12 col-sm-9 col-md-6 col-lg-5">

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
                                        onChange={handleEmailChange}
                                        required
                                    />
                                    {errors.email && (
                                        <div className="invalid-feedback fw-semibold position-absolute" style={{ bottom: '-28px', left: '2px' }}>
                                            {errors.email}
                                        </div>
                                    )}
                                </div>

                                <button type="submit" className="btn btn-primary w-100 fw-bold shadow-sm mt-2">
                                    Send OTP
                                </button>

                                <div className="text-center mt-3">
                                    <p className="mb-0 text-muted small">Already have an account?</p>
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
    );
}

export default SignupOTP;

