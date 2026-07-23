import React, { useState } from 'react';
import '../styles/CreateBlog.css';
import screen from '../assets/screen.jpg';
import { createBlogApi } from '../api/AuthApi';
import { useNavigate } from 'react-router-dom';


const CreateBlog = () => {

    const navigate = useNavigate();
    const [blogData, setBlogData] = useState({
        title: '',
        description: '',
        category: '',
        image: null,
        imagePreview: screen,
        errors: {}
    });

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setBlogData((prev) => ({
            ...prev,
            [id]: value,
            errors: {
                ...prev.errors,
                [id]: ''
            }
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setBlogData((prev) => ({
                ...prev,
                error: '',
                image: file,
                imagePreview: URL.createObjectURL(file),
                errors: {
                    ...prev.errors,
                    image: ''
                }
            }));
        }
    };

    // Form validation
    const validateForm = () => {
        let currentErrors = {};
        let isValid = true;

        // title validation
        if (!blogData.title.trim()) {
            currentErrors.title = 'Blog title is required.';
            isValid = false;
        } else if (blogData.title.trim().length < 5) {
            currentErrors.title = 'Title must be at least 5 characters long.';
            isValid = false;
        }

        // 2. description validation
        if (!blogData.description.trim()) {
            currentErrors.description = 'Blog description is required.';
            isValid = false;
        } else if (blogData.description.trim().length < 5) {
            currentErrors.description = 'Description must be at least 5 characters long.';
            isValid = false;
        }

        // 3. category validation
        if (!blogData.category) {
            currentErrors.category = 'Please select a blog category.';
            isValid = false;
        }

        // 4. image validation
        if (!blogData.image) {
            currentErrors.image = 'Please upload a blog image.';
            isValid = false;
        }

        // Set all errors in state
        setBlogData((prev) => ({ ...prev, errors: currentErrors }));
        return isValid;
    };



    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {

            const formData = new FormData();
            formData.append('title', blogData.title);
            formData.append('content', blogData.description);
            formData.append('category', blogData.category);
            formData.append('blog', blogData.image);

            try {
                const response = await createBlogApi(formData);

                if (response.status === 200 || response.status === 201) {
                    alert("Blog Created Successfully!");
                    navigate('/profile');
                } else {
                    alert(response.data?.message || "Something went wrong.");
                }
            } catch (error) {
                console.error("API Error:", error);
                alert("Failed to connect to the server.");
            }
        } else {
            console.log("Validation Failed.");
        }
    };

    return (
        <div className="container my-5 d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>

            <div className="card create-blog-card shadow border-1 p-4 w-100" style={{ maxWidth: '600px', borderRadius: '16px' }}>

                <div className="text-center">
                    <h3 className="mb-4 text-primary fw-bold">Create New Blog</h3>

                    {/* image preview */}
                    <div className="mb-4">
                        <div className="position-relative d-inline-block w-100">
                            <img
                                id="profilePreview"
                                src={blogData.imagePreview}
                                className="img-fluid preview-img   shadow-sm"
                            />
                        </div>

                        {/* file upload input */}
                        <div className="mt-3 text-center">
                            <input
                                type="file"
                                accept="image/*"
                                // className="form-control form-control-sm d-inline-block"
                                className={`form-control form-control-sm d-inline-block ${blogData.errors.image ? 'is-invalid' : ''}`}
                                style={{ maxWidth: '280px' }}
                                onChange={handleImageChange}

                            />
                            {blogData.errors.image && (
                                <div className="text-danger fw-semibold mt-1">
                                    <small>{blogData.errors.image}</small>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* form */}
                <form onSubmit={handleSubmit} noValidate>

                    {/* blog title */}
                    <div className="mb-3 text-start">
                        <label className="form-label fw-bold">Blog Title</label>
                        <input
                            type="text"
                            // className="form-control form-control-lg"
                            className={`form-control form-control-lg ${blogData.errors.title ? 'is-invalid' : ''}`}
                            id="title"
                            placeholder="Enter blog title..."
                            style={{ fontSize: '1rem', borderRadius: '8px' }}
                            value={blogData.title}
                            onChange={handleInputChange}

                        />
                        {blogData.errors.title && (
                            <div className="invalid-feedback fw-semibold">{blogData.errors.title}</div>
                        )}
                    </div>

                    {/* blog description */}
                    <div className="mb-3 text-start">
                        <label className="form-label fw-bold">Blog Description</label>
                        <textarea
                            // className="form-control"
                            className={`form-control ${blogData.errors.description ? 'is-invalid' : ''}`}
                            id="description"
                            rows="5"
                            placeholder="Enter blog description..."
                            style={{ borderRadius: '8px' }}
                            value={blogData.description}
                            onChange={handleInputChange}

                        ></textarea>
                        {blogData.errors.description && (
                            <div className="invalid-feedback fw-semibold">{blogData.errors.description}</div>
                        )}
                    </div>

                    {/* blog category */}
                    <div className="mb-4 text-start">
                        <label className="form-label fw-bold">Blog Category</label>
                        <select
                            // className="form-select form-control-lg"
                            className={`form-select form-control-lg ${blogData.errors.category ? 'is-invalid' : ''}`}
                            id="category"
                            style={{ fontSize: '1rem', borderRadius: '8px' }}
                            value={blogData.category}
                            onChange={handleInputChange}

                        >
                            <option value="">Select Category</option>
                            <option value="Technology">Technology</option>
                            <option value="Health">Health</option>
                            <option value="Fashion">Fashion</option>
                            <option value="Travel">Travel</option>
                            <option value="Food">Food</option>
                            <option value="Music">Music</option>
                        </select>
                        {blogData.errors.category && (
                            <div className="invalid-feedback fw-semibold">{blogData.errors.category}</div>
                        )}
                    </div>

                    {/* submit button */}
                    <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm" style={{ borderRadius: '8px', fontSize: '1.05rem' }}>
                        Create Blog
                    </button>
                </form>

            </div>
        </div>
    );
};

export default CreateBlog;

