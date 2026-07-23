import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css';
import { signupUser } from '../api/AuthApi';

function Register() {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        password: '',
        confirmPassword: '',
        otp: ''
    });

    const [profileImage, setProfileImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
        setErrors((prev) => ({ ...prev, [id]: '' }));
    };

    const validateForm = () => {
        let currentErrors = {};
        let isValid = true;

        if (!formData.firstname.trim()) {
            currentErrors.firstname = 'First name is required.';
            isValid = false;
        }
        if (!formData.lastname.trim()) {
            currentErrors.lastname = 'Last name is required.';
            isValid = false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            currentErrors.email = 'Email is required.';
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            currentErrors.email = 'Please enter a valid email address.';
            isValid = false;
        }

        if (!formData.password) {
            currentErrors.password = 'Password is required.';
            isValid = false;
        }
        else if (!formData.password.trim()) {
            currentErrors.password = 'Password cannot contain only spaces.';
            isValid = false;
        }
        else if (formData.password.length < 6) {
            currentErrors.password = 'Password must be at least 6 characters.';
            isValid = false;
        }

        if (!formData.confirmPassword) {
            currentErrors.confirmPassword = 'Confirm password is required.';
            isValid = false;
        } else if (formData.password !== formData.confirmPassword) {
            currentErrors.confirmPassword = 'Password and Confirm Password do not match!';
            isValid = false;
        }

        if (!formData.otp.trim()) { currentErrors.otp = 'OTP is required.'; isValid = false; }
        // if (!profileImage) { currentErrors.profilePic = 'Profile image is required.'; isValid = false; }
        if (profileImage === null || profileImage === undefined) {
            currentErrors.profilePic = 'Profile image is required.';
            isValid = false;
        }
        setErrors(currentErrors);
        return isValid;
    };


    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setProfileImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setErrors((prev) => ({ ...prev, profilePic: '' }));
        }
    };



    const handleRegisterSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {

            try {
                const data = new FormData();
                data.append('firstname', formData.firstname.trim());
                data.append('lastname', formData.lastname.trim());
                data.append('email', formData.email.trim());
                data.append('password', formData.password);
                data.append('confirmPassword', formData.confirmPassword);
                data.append('otp', formData.otp.trim());

                if (profileImage) {
                    data.append('userphoto', profileImage);
                }
                console.log("FormData", data.get('userphoto'));


                const response = await signupUser(data);

                if (response.status === 200 || response.status === 201) {
                    alert("Registration successful!");
                    navigate('/');
                }


            } catch (error) {
                console.error("Signup Error:", error);

                const backendMsg = error.response?.data?.message;

                const ErrorMessage = backendMsg
                    ? `Server error + ${backendMsg}`
                    : "Registration failed. Please try again.";

                alert(ErrorMessage);
            }
        } else {
            console.log("Validation Failed.");
        }
    };

    return (
        <div className="login-page-wrapper">
            <div className="container">
                <div className="row w-100 mx-auto my-3">
                    <div className="col-12 col-sm-10 col-md-8 col-lg-7 col-xl-6 mx-auto">
                        <div className="login-form card p-3 shadow rounded-4 bg-light">
                            <h3 className="text-center mb-3 fw-bold text-primary">Create Your Account</h3>

                            <form onSubmit={handleRegisterSubmit} noValidate>
                                {/* Profile Pic Section */}

                                <div className="text-center mb-3">

                                    <img
                                        id="profilePreview"
                                        src={previewUrl}
                                        className="rounded-circle border bg-secondary-subtle"
                                        width="100"
                                        height="100"
                                        style={{
                                            objectFit: 'cover',
                                            borderRadius: '50%',
                                            display: 'inline-block'
                                        }}
                                    />

                                    <div className="mt-2">
                                        <input
                                            type="file"
                                            id="profilePic"
                                            accept="image/*"
                                            className={`form-control form-control-sm mx-auto ${errors.profilePic ? 'is-invalid' : ''}`}
                                            style={{ width: '45%', minWidth: '200px' }}
                                            onChange={handleImageChange}
                                        />
                                        {/* <small id="profileError" className="text-danger"></small> */}
                                        {errors.profilePic && (
                                            <small className="text-danger fw-semibold d-block mt-1">{errors.profilePic}</small>
                                        )}
                                    </div>
                                </div>

                                {/* First Name */}
                                <div className="mb-4 row align-items-center">
                                    <label className="col-12 col-sm-4 fw-semibold mb-1 mb-sm-0">First Name</label>
                                    <div className="col-12 col-sm-8 position-relative">
                                        <input
                                            type="text"
                                            id="firstname"
                                            name="firstname"
                                            className={`form-control ${errors.firstname ? 'is-invalid' : ''}`}
                                            placeholder="Enter first name"
                                            value={formData.firstname}
                                            onChange={handleInputChange}
                                            required />
                                        {errors.firstname && (
                                            <div className="invalid-feedback fw-semibold position-absolute" >{errors.firstname}</div>
                                        )}
                                    </div>
                                </div>


                                {/* Last Name */}
                                <div className="mb-4 row align-items-center">
                                    <label className="col-12 col-sm-4 fw-semibold mb-1 mb-sm-0">Last Name</label>
                                    <div className="col-12 col-sm-8 position-relative">
                                        <input
                                            type="text"
                                            id="lastname"
                                            name="lastname"
                                            className={`form-control ${errors.lastname ? 'is-invalid' : ''}`}
                                            placeholder="Enter last name"
                                            value={formData.lastname}
                                            onChange={handleInputChange}
                                            required />
                                        {errors.lastname && (
                                            <div className="invalid-feedback fw-semibold position-absolute" >{errors.lastname}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="mb-4 row align-items-center">
                                    <label className="col-12 col-sm-4 fw-semibold mb-1 mb-sm-0">Email</label>
                                    <div className="col-12 col-sm-8 position-relative">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            placeholder="Enter email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required />
                                        {errors.email && (
                                            <div className="invalid-feedback fw-semibold position-absolute" >{errors.email}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="mb-4 row align-items-center">
                                    <label className="col-12 col-sm-4 fw-semibold mb-1 mb-sm-0">Password</label>
                                    <div className="col-12 col-sm-8 position-relative">
                                        <input
                                            type="password"
                                            id="password"
                                            name="password"
                                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                            placeholder="••••••••"
                                            autoComplete="new-password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            required />
                                        {errors.password && (
                                            <div className="invalid-feedback fw-semibold position-absolute" >{errors.password}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="mb-4 row align-items-center">
                                    <label className="col-12 col-sm-4 fw-semibold mb-1 mb-sm-0">Confirm Password</label>
                                    <div className="col-12 col-sm-8 position-relative">
                                        <input
                                            type="password"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                                            placeholder="••••••••"
                                            autoComplete="new-password"
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                            required />
                                        {errors.confirmPassword && (
                                            <div className="invalid-feedback fw-semibold position-absolute" >{errors.confirmPassword}</div>
                                        )}
                                    </div>
                                </div>

                                {/* OTP */}
                                <div className="mb-4 row align-items-center">
                                    <label className="col-12 col-sm-4 fw-semibold mb-1 mb-sm-0">OTP</label>
                                    <div className="col-12 col-sm-8 position-relative">
                                        <input
                                            type="text"
                                            id="otp"
                                            name="otp"
                                            className={`form-control ${errors.otp ? 'is-invalid' : ''}`}
                                            placeholder="Enter OTP"
                                            value={formData.otp}
                                            onChange={handleInputChange}
                                            required />
                                        {errors.otp && (
                                            <div className="invalid-feedback fw-semibold position-absolute" >{errors.otp}</div>
                                        )}
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary fw-bold py-2 w-100 shadow-sm">Register Now</button>

                                <div className="text-center mt-3">
                                    <p className="mb-0 text-muted small">Already a member? <Link to="/" className="text-primary fw-bold text-decoration-none">Login Here</Link></p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
