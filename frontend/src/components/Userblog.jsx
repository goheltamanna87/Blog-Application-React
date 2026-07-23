import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { deleteBlogApi, editBlogApi } from '../api/AuthApi';
import defaultUserPic from '../assets/group.webp';
import BlogViewModal from './BlogViewModal';

const Userblog = ({ myBlogs, user }) => {

    const [selectedBlog, setSelectedBlog] = useState(null);
    const fileInputRef = useRef(null);
    const [editData, setEditData] = useState({
        id: '',
        title: '',
        content: '',
        category: '',
        blog: null,
        imagePreview: defaultUserPic
    });

    // delete blog
    const handleDelete = async (blogId) => {
        console.log("Deleting blog:", blogId);

        const confirmDelete = window.confirm("Are you sure you want to delete this blog?");

        if (confirmDelete) {
            try {
                const response = await deleteBlogApi(blogId);

                if (response.status === 200 || response.status === 201) {
                    alert("Blog Deleted Successfully!");
                    window.location.reload();
                } else {
                    alert(response.data?.message || "Failed to delete the blog.");
                }
            } catch (error) {
                console.error("Delete API Error:", error);
                alert("Something went wrong while deleting the blog.");
            }
        }
    };

    const style = {
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    };

    const handleInputChange = (e) => {
        const { id, value } = e.target;

        const errorKey = id === 'content' ? 'description' : id;

        setEditData((prev) => ({
            ...prev,
            [id]: value,
            errors: {
                ...prev.errors,
                [errorKey]: ''
            }
        }));
    };


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setEditData(prev => ({
                ...prev,
                blog: file,
                imagePreview: URL.createObjectURL(file)
            }));
        }
    };
    const loadEditData = (blog) => {
        console.log(blog);
        setEditData({
            id: blog._id || blog.id,
            title: blog.title || '',
            content: blog.description || '',
            category: blog.category || '',
            blog: null,
            imagePreview: blog.blogImagePath || defaultUserPic,
            errors: {}
        });
    };

    //validation 
    const validateEditForm = () => {
        let currentErrors = {};
        let isValid = true;

        // 1. Title validation
        if (!editData.title || !editData.title.trim()) {
            currentErrors.title = 'Blog title is required.';
            isValid = false;
        } else if (editData.title.trim().length < 5) {
            currentErrors.title = 'Title must be at least 5 characters long.';
            isValid = false;
        }

        // 2. Description (content) validation
        if (!editData.content || !editData.content.trim()) {
            currentErrors.description = 'Blog description is required.';
            isValid = false;
        } else if (editData.content.trim().length < 5) {
            currentErrors.description = 'Description must be at least 5 characters long.';
            isValid = false;
        }

        setEditData((prev) => ({ ...prev, errors: currentErrors }));
        return isValid;
    };

    // edit blog
    const handleblogSubmit = async (e) => {
        e.preventDefault();

        if (!validateEditForm()) {
            return;
        }

        const formData = new FormData();
        formData.append('title', editData.title);
        formData.append('description', editData.content);
        formData.append('category', editData.category);

        if (editData.blog) {
            formData.append('blog', editData.blog);
        }

        try {
            const response = await editBlogApi(editData.id, formData);

            if (response.status === 200 || response.status === 201) {
                alert("Blog Updated Successfully!");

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

    useEffect(() => {
        if (editData.id) {
            document.body.style.overflow = "hidden";
            document.documentElement.style.overflow = "hidden";
            document.body.classList.add("modal-open");
        }


        return () => {
            document.body.style.overflow = "unset";
            document.documentElement.style.overflow = "unset";
            document.body.classList.remove("modal-open");
        };
    }, [editData.id]);

    const clearEditModal = () => {
        setEditData({
            id: '',
            title: '',
            content: '',
            category: '',
            blog: null,
            imagePreview: defaultUserPic,
            errors: {}
        });
    };

    return (
        <div className="container">
            {/* header section*/}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold mb-0">My Published Blogs</h3>
                <Link to="/createblog" className="btn btn-success btn-sm fw-semibold">+ Create New Blog</Link>
            </div>

            {/* blogs */}
            <div className="row">
                {myBlogs && myBlogs.length > 0 ? (
                    myBlogs.map((blog) => {
                        const imageUrl = blog.blogImagePath
                            ? blog.blogImagePath
                            : "img/default-blog.png";

                        return (
                            <div key={blog._id} className="col-md-4 mb-4">
                                <div className="card shadow-sm h-100 border-0">
                                    <img
                                        src={imageUrl}
                                        className="card-img-top"
                                        style={{ height: '180px', objectFit: 'cover' }}
                                        alt={blog.title}
                                    />
                                    <div className="card-body d-flex flex-column">
                                        <h5 className="card-title fw-bold text-dark mb-2">
                                            {blog.title}
                                        </h5>

                                        <p className="text-secondary mb-1 small">
                                            <strong>Category : </strong> {blog.category}
                                        </p>

                                        <p className="text-secondary mb-1 small">
                                            <strong>Author : </strong> {user.firstname} {user.lastname}
                                        </p>


                                        <p className="card-text small flex-grow-1" style={style}>
                                            {blog.description}
                                        </p>

                                        {/* buttons */}
                                        <div className="d-flex gap-2">
                                            <button
                                                className="btn btn-info btn-sm text-white px-3 fw-semibold"
                                                data-bs-toggle="modal"
                                                data-bs-target="#viewBlogModal"
                                                onClick={() => setSelectedBlog(blog)}
                                            >
                                                View
                                            </button>

                                            <button
                                                className="btn btn-warning btn-sm text-white px-3 fw-semibold"
                                                data-bs-toggle="modal"
                                                data-bs-target="#editblogModal"
                                                onClick={() => loadEditData(blog)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm px-3 fw-semibold"
                                                onClick={() => handleDelete(blog._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="col-12 text-center text-muted my-4 py-4 bg-light rounded border border-dashed">
                        You haven't published any blogs yet.
                    </div>
                )}
            </div>

            {/* Edit Blog Modal */}
            <div className="modal fade" id="editblogModal" tabIndex="-1" aria-labelledby="editProfileModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content" style={{ borderRadius: '12px' }}>
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold text-primary" id="editProfileModalLabel">Edit Blog Details</h5>
                            <button
                                type="button"
                                id="closeEditModalBtn"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                                onClick={clearEditModal}
                            ></button>
                        </div>
                        <form onSubmit={handleblogSubmit}>
                            <div className="modal-body text-start">

                                {/* Image Preview */}
                                <div className="text-center mb-3">
                                    <img
                                        src={editData.imagePreview}
                                        alt="Preview"
                                        className="border shadow-sm mb-2"
                                        style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }}
                                    />
                                    <div className="mt-3">
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            accept="image/*"
                                            className="form-control form-control-sm d-inline-block"
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                </div>

                                {/* title Input */}
                                <div className="mb-3">
                                    <label htmlFor="title" className="form-label fw-bold">Title</label>
                                    <input
                                        type="text"
                                        className={`form-control ${editData.errors?.title ? 'is-invalid' : ''}`}
                                        id="title"
                                        value={editData.title}
                                        onChange={handleInputChange}
                                    />
                                    {/* title error msg */}
                                    {editData.errors?.title && (
                                        <div className="text-danger small mt-1 fw-semibold">
                                            {editData.errors.title}
                                        </div>
                                    )}
                                </div>

                                {/* description Input */}
                                <div className="mb-3">
                                    <label htmlFor="content" className="form-label fw-bold">Description</label>
                                    <textarea
                                        className={`form-control ${editData.errors?.description ? 'is-invalid' : ''}`}
                                        rows="3"
                                        id="content"
                                        style={{ borderRadius: '8px' }}
                                        value={editData.content}
                                        onChange={handleInputChange}
                                    ></textarea>
                                    {/* ૨. description error msg */}
                                    {editData.errors?.description && (
                                        <div className="text-danger small mt-1 fw-semibold">
                                            {editData.errors.description}
                                        </div>
                                    )}
                                </div>

                                {/* category Input */}
                                <div className="mb-3">
                                    <label htmlFor="category" className="form-label fw-bold">Category</label>
                                    <select
                                        className="form-select"
                                        id="category"
                                        style={{ fontSize: '1rem', borderRadius: '8px' }}
                                        value={editData.category}
                                        onChange={handleInputChange}
                                    >
                                        <option value="Technology">Technology</option>
                                        <option value="Health">Health</option>
                                        <option value="Fashion">Fashion</option>
                                        <option value="Travel">Travel</option>
                                        <option value="Food">Food</option>
                                        <option value="Music">Music</option>
                                    </select>
                                </div>

                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    id="closeEditModalBtn"
                                    className="btn btn-secondary"
                                    data-bs-dismiss="modal"
                                    onClick={clearEditModal}
                                >
                                    Close
                                </button>
                                <button type="submit" className="btn btn-primary fw-semibold">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>


            <BlogViewModal
                blogData={selectedBlog}
                onClose={() => setSelectedBlog(null)}
            />

        </div>
    );
};

export default Userblog;


