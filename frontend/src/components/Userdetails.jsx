import React, { useState, useRef } from 'react';
import defaultUserPic from '../assets/group.webp';
import '../styles/profile.css';
import { logoutUserApi, updateProfileApi } from '../api/AuthApi';


const Userdetails = ({ user }) => {
    const fileInputRef = useRef(null);
    const [editData, setEditData] = useState({
        firstname: '',
        lastname: '',
        userphoto: null,
        imagePreview: defaultUserPic,
        errors: {}
    });

    //validation edit profile form
    const validateProfileForm = () => {
        let currentErrors = {};
        let isValid = true;

        // First Name Validation
        if (!editData.firstname || !editData.firstname.trim()) {
            currentErrors.firstname = 'First name is required.';
            isValid = false;
        } else if (editData.firstname.trim().length < 2) {
            currentErrors.firstname = 'First name must be at least 2 characters.';
            isValid = false;
        }

        // Last Name Validation
        if (!editData.lastname || !editData.lastname.trim()) {
            currentErrors.lastname = 'Last name is required.';
            isValid = false;
        } else if (editData.lastname.trim().length < 2) {
            currentErrors.lastname = 'Last name must be at least 2 characters.';
            isValid = false;
        }

        setEditData((prev) => ({ ...prev, errors: currentErrors }));
        return isValid;
    };

    // input change handler
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setEditData(prev => ({
            ...prev, [id]: value,
            errors: {
                ...prev.errors,
                [id]: ''
            }
        }));
    };

    // image change handler
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setEditData(prev => ({
                ...prev,
                userphoto: file,
                imagePreview: URL.createObjectURL(file)
            }));
        }
    };

    // edit blog modual under details load
    const loadEditData = () => {
        if (user) {
            setEditData({
                firstname: user.firstname || '',
                lastname: user.lastname || '',
                userphoto: null,
                imagePreview: user.userImagePath || defaultUserPic,
                errors: {}
            });
        }
    };

    // profile edit submit function
    const handleProfileSubmit = async (e) => {
        e.preventDefault();

        if (!validateProfileForm()) {
            return;
        }

        const formData = new FormData();
        formData.append('firstname', editData.firstname);
        formData.append('lastname', editData.lastname);

        if (editData.userphoto) {
            formData.append('userphoto', editData.userphoto);
        }

        try {
            const response = await updateProfileApi(formData);

            if (response.status === 200 || response.status === 201) {
                alert("Profile Updated Successfully!");

                //model close
                document.getElementById("closeEditModalBtn")?.click();
                window.location.reload();
            } else {
                alert(response.data?.message || "Something went wrong.");
            }
        } catch (error) {
            console.error("Update Profile Error:", error);
            alert("Failed to update profile.");
        }
    };


    //logout function
    const logout = async () => {
        const confirmLogout = window.confirm("Are you sure you want to logout?");

        if (confirmLogout) {
            try {
                const response = await logoutUserApi();

                if (response.status === 200 || response.status === 201) {
                    alert("Logged out successfully!");
                }
            } catch (error) {
                console.error("Logout API Error:", error);
            } finally {
                localStorage.removeItem("token");
                window.location.href = "/";
            }
        }
    };

    return (
        <div className="container">
            {/* User Profile Header */}
            <div className="row p-4 shadow-sm rounded bg-light border mx-0 align-items-center">
                <div className="col-md-3 text-center mb-3 mb-md-0">
                    <img
                        id="userProfilePic"
                        src={user?.userImagePath ? user.userImagePath : defaultUserPic}
                        className="rounded-circle border shadow-sm"
                        width="200"
                        height="200"
                        style={{ objectFit: 'cover' }}
                        alt="Profile"
                        onError={(e) => { e.target.src = defaultUserPic; }}
                    />
                </div>

                <div className="col-md-9 text-center text-md-start">
                    <h2 id="userProfileName" className="fw-bold text-primary mb-1">
                        {user ? `${user.firstname} ${user.lastname}` : 'User Name'}
                    </h2>
                    <p id="userProfileEmail" className="text-muted fs-5 mb-3">
                        {user?.email ? user.email : 'user@example.com'}
                    </p>
                    <div className="d-flex gap-2 justify-content-center justify-content-md-start">
                        <button
                            className="btn btn-primary btn-sm px-4 fw-semibold"
                            data-bs-toggle="modal"
                            data-bs-target="#editProfileModal"
                            onClick={loadEditData}
                        >
                            Edit Profile
                        </button>
                        <button
                            className="btn btn-outline-danger btn-sm px-4 fw-semibold"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
            <hr className="my-5" />

            {/* Edit Profile Modal */}
            <div className="modal fade" id="editProfileModal" tabIndex="-1" aria-labelledby="editProfileModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content" style={{ borderRadius: '12px' }}>
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold text-primary" id="editProfileModalLabel">Edit Profile Details</h5>
                            <button type="button" id="closeEditModalBtn" className="btn-close" data-bs-dynamic="modal" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleProfileSubmit}>
                            <div className="modal-body text-start">

                                {/* Image Preview */}
                                <div className="text-center mb-2">
                                    <img
                                        src={editData.imagePreview}
                                        onClick={() => fileInputRef.current.click()}
                                        alt="Preview"
                                        className="rounded-circle border shadow-sm mb-2"
                                        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                                    />
                                    <div>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            accept="image/*"
                                            className="form-control form-control-sm d-inline-block"
                                            style={{ maxWidth: '250px' }}
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                </div>

                                {/* First Name Input */}
                                <div className="mb-2">
                                    <label htmlFor="firstname" className="form-label fw-bold">First Name</label>
                                    <input
                                        type="text"
                                        className={`form-control ${editData.errors?.firstname ? 'is-invalid' : ''}`}
                                        id="firstname"
                                        value={editData.firstname}
                                        onChange={handleInputChange}
                                    />
                                    {/* Error Message */}
                                    {editData.errors?.firstname && (
                                        <div className="text-danger small mt-1 fw-semibold">
                                            {editData.errors.firstname}
                                        </div>
                                    )}
                                </div>

                                {/* Last Name Input */}
                                <div className="mb-2">
                                    <label htmlFor="lastname" className="form-label fw-bold">Last Name</label>
                                    <input
                                        type="text"
                                        className={`form-control ${editData.errors?.lastname ? 'is-invalid' : ''}`}
                                        id="lastname"
                                        value={editData.lastname}
                                        onChange={handleInputChange}
                                    />
                                    {editData.errors?.lastname && (
                                        <div className="text-danger small mt-1 fw-semibold">
                                            {editData.errors.lastname}
                                        </div>
                                    )}
                                </div>

                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary fw-semibold" data-bs-dismiss="modal">Cancel</button>
                                <button type="submit" className="btn btn-primary fw-semibold">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Userdetails;
