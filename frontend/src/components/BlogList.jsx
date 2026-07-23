import React, { useState, useEffect } from 'react';
import blog1 from '../assets/blog1.jpg';
import i2 from '../assets/i2.png';
import i1 from '../assets/i1.png';
import '../styles/Home.css';
import { getBlogs, getBlogsByUserId } from '../api/AuthApi';
import BlogViewModal from './BlogViewModal';
import LikeButton from './LikeButton';
function BlogList({ selectedUserId, setSelectedUserId, users, userLikes, onLikeToggle }) {

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedBlog, setSelectedBlog] = useState(null);

    // Fetch all blogs
    const fetchAllBlogs = async () => {
        setLoading(true);
        try {
            let response;

            // user list under user click 
            if (selectedUserId && selectedUserId !== '') {
                response = await getBlogsByUserId(selectedUserId);
            } else {
                //user click under all users click default
                response = await getBlogs('', selectedCategory);
            }

            if (response && response.status === 200 && response.data.blogs) {
                setBlogs(response.data.blogs);
            } else {
                setBlogs([]);
            }
        } catch (error) {
            console.error("Error fetching all blogs from API:", error);
            setBlogs([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllBlogs();
    }, [selectedUserId, selectedCategory]);

    if (loading) {
        return <div className="text-center p-5 text-muted fw-semibold">Loading blog posts...</div>;
    }


    const getAuthorName = (blogUserId) => {
        const foundUser = users.find(u => u._id === blogUserId);
        if (foundUser) {
            return `${foundUser.firstname} ${foundUser.lastname}`;
        }
        return "Unknown Author";
    };

    const style = {
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    };

    // filter by category
    const displayedBlogs = blogs.filter(blog => {
        if (selectedUserId && selectedUserId !== '' && selectedCategory !== 'All') {
            return blog.category === selectedCategory;
        }
        return true;
    });

    return (
        <div className="blog-list-container shadow-sm">
            {/* header and category selection */}
            <div className="section-header d-flex justify-content-between align-items-center mb-4">
                <h4 className="section-title mb-3">Latest Blog Posts</h4>
                <select
                    className="form-select mb-3"
                    style={{ width: '150px' }}
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="All">All</option>
                    <option value="Technology">Technology</option>
                    <option value="Health">Health</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Travel">Travel</option>
                    <option value="Food">Food</option>
                    <option value="Music">Music</option>
                </select>
            </div>

            {/* blog cards  */}
            <div id="blog-display-container">
                {displayedBlogs.length > 0 ? (
                    displayedBlogs.map((blog) => (
                        <div key={blog._id} className="blog-card shadow-sm mb-4 d-flex p-3 bg-white rounded">

                            <div className="blog-img-box me-3" >
                                <img
                                    src={blog.blogImagePath}
                                    alt={blog.title}
                                    className="blog-img"
                                />
                            </div>


                            <div className="blog-details flex-grow-1">
                                <div className="d-flex align-items-center justify-content-between">
                                    <h5 className="fw-bold text-primary">{blog.title} </h5>
                                    {/* <i className="fa-solid fa-heart" style={{ cursor: 'pointer', fontSize: '22px', color: 'gray' }}></i> */}

                                    <LikeButton
                                        blogId={blog._id}
                                        initialLiked={userLikes ? userLikes.includes(blog._id) : false}
                                        onStateToggle={(isLiked) => onLikeToggle(blog._id, isLiked)}
                                    />

                                </div>

                                <p className="text-secondary mb-1">
                                    <strong>Category : </strong>
                                    {blog.category}
                                </p>

                                <p className="text-secondary mb-1">
                                    <strong>Author : </strong>
                                    {getAuthorName(blog.userId)}
                                </p>

                                <p style={style}>{blog.description}</p>

                                <button
                                    className="btn btn-outline-primary btn-sm fw-semibold"
                                    data-bs-toggle="modal"
                                    data-bs-target="#viewBlogModal"
                                    onClick={() => setSelectedBlog(blog)}
                                >
                                    Read More
                                </button>

                            </div>

                        </div>
                    ))
                ) : (
                    <div className="text-center text-muted my-4">No blogs found for the selected category.</div>
                )}
            </div>

            <BlogViewModal
                blogData={selectedBlog}
                onClose={() => setSelectedBlog(null)}
            />
        </div>
    );
}

export default BlogList;
