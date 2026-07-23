import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css';
import { verifyResetOtp } from '../api/AuthApi';

function ForgotPassword() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        otp: '',
        newPassword: '',
        errors: {}
    });

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
            errors: {
                ...prev.errors,
                [id]: ''
            }
        }));
    };

    const validateForm = () => {
        let currentErrors = {};
        let isValid = true;

        // email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            currentErrors.email = 'Email is required.';
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            currentErrors.email = 'Please enter a valid email address.';
            isValid = false;
        }

        // OTP validation
        if (!formData.otp.trim()) {
            currentErrors.otp = 'OTP Code is required.';
            isValid = false;
        }

        // password validation
        if (!formData.newPassword) {
            currentErrors.newPassword = 'Password is required.';
            isValid = false;
        }
        else if (!formData.newPassword.trim()) {
            currentErrors.newPassword = 'Password cannot contain only spaces.';
            isValid = false;
        }
        else if (formData.newPassword.length < 6) {
            currentErrors.newPassword = 'Password must be at least 6 characters.';
            isValid = false;
        }

        setFormData((prev) => ({ ...prev, errors: currentErrors }));
        return isValid;
    };

    const handleResetSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            try {
                const resetData = {
                    email: formData.email.trim(),
                    otp: formData.otp.trim(),
                    newPassword: formData.newPassword
                };

                const response = await verifyResetOtp(resetData);

                if (response.status === 200 || response.status === 201) {
                    const successMessage = response.data?.message || "Password updated successfully!";
                    alert(successMessage);
                    navigate('/');
                }

            } catch (error) {
                console.error("Reset Password API Error:", error);

                if (error.response && error.response.data) {
                    const errorMessage = error.response.data.message || "Something went wrong.";
                    alert(errorMessage);
                } else {
                    alert("Server connection failed. Please try again later.");
                }
            }

        } else {
            console.log("Form validation failed.");
        }

    };

    return (
        <div className="login-page-wrapper">
            <div className="container-fluid">
                <div className="row justify-content-center">

                    <div className="col-12 col-sm-9 col-md-6 col-lg-5">

                        <div className="card shadow p-4 rounded-4 bg-light login-form">
                            <h2 className="text-center text-primary fw-bold mb-4">Forgot Password</h2>

                            <form onSubmit={handleResetSubmit} noValidate>

                                {/* email */}
                                <div className="mb-4 position-relative">
                                    <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className={`form-control ${formData.errors.email ? 'is-invalid' : ''}`}
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        autoComplete="username"
                                    />
                                    {formData.errors.email && (
                                        <div className="invalid-feedback fw-semibold position-absolute" style={{ top: '100%', left: '2px', marginTop: '1px' }}>
                                            {formData.errors.email}
                                        </div>
                                    )}
                                </div>

                                {/* otp */}
                                <div className="mb-4 position-relative">
                                    <label htmlFor="otp" className="form-label fw-semibold">OTP Code</label>
                                    <input
                                        type="text"
                                        id="otp"
                                        className={`form-control ${formData.errors.otp ? 'is-invalid' : ''}`}
                                        placeholder="Enter OTP"
                                        value={formData.otp}
                                        onChange={handleInputChange}
                                    />
                                    {formData.errors.otp && (
                                        <div className="invalid-feedback fw-semibold position-absolute" style={{ top: '100%', left: '2px', marginTop: '1px' }}>
                                            {formData.errors.otp}
                                        </div>
                                    )}
                                </div>

                                {/* new password */}
                                <div className="mb-4 position-relative">
                                    <label htmlFor="newPassword" className="form-label fw-semibold">New Password</label>
                                    <input
                                        type="password"
                                        id="newPassword"
                                        className={`form-control ${formData.errors.newPassword ? 'is-invalid' : ''}`}
                                        placeholder="Enter new password"
                                        value={formData.newPassword}
                                        onChange={handleInputChange}
                                        autoComplete="new-password"
                                    />
                                    {formData.errors.newPassword && (
                                        <div className="invalid-feedback fw-semibold position-absolute" style={{ top: '100%', left: '2px', marginTop: '1px' }}>
                                            {formData.errors.newPassword}
                                        </div>
                                    )}
                                </div>

                                <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm mt-2">
                                    Update Password
                                </button>

                                <div className="text-center mt-3">
                                    <Link to="/" className="fw-bold text-decoration-none text-primary">
                                        Back to Login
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

export default ForgotPassword;