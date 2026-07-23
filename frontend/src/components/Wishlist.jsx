import React, { useState, useEffect } from 'react';
import { getBlogs, getUserLikesApi, getUserProfile } from '../api/AuthApi';
import LikeButton from './LikeButton';
import BlogViewModal from './BlogViewModal';
import { Link } from 'react-router-dom';
import EmptyState from './EmptyState';

const Wishlist = () => {
    const [wishlistBlogs, setWishlistBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBlog, setSelectedBlog] = useState(null);
    const [users, setUsers] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');

    // data fetch
    const fetchWishlistData = async () => {
        try {
            const [blogsRes, likesRes] = await Promise.all([
                getBlogs('', 'All'),
                getUserLikesApi()
            ]);

            if (blogsRes.status === 200 && likesRes.status === 200) {
                const allBlogs = blogsRes.data.blogs || [];
                const likedIds = likesRes.data.likes || [];

                // filter liked blogs
                const filteredBlogs = allBlogs.filter(blog => likedIds.includes(blog._id));
                setWishlistBlogs(filteredBlogs);
            }
        } catch (error) {
            console.error("Error fetching wishlist blogs:", error);
        }
    };

    const fetchAllUsers = async () => {
        try {
            const response = await getUserProfile();
            if (response.status === 200 && response.data?.users) {
                setUsers(response.data.users);
            }
        } catch (error) {
            console.error("Error fetching users list:", error);
        }
    };

    useEffect(() => {
        const loadAllData = async () => {
            setLoading(true);
            await fetchWishlistData();
            await fetchAllUsers();
            setLoading(false);
        };
        loadAllData();
    }, []);

    // handle dislike action
    const handleUnlikeAction = (blogId, isLiked) => {
        if (!isLiked) {
            setWishlistBlogs(prevBlogs => prevBlogs.filter(blog => blog._id !== blogId));
        }
    };

    const getAuthorName = (blogUserId) => {
        const foundUser = users.find(u => u._id === blogUserId);
        return foundUser ? `${foundUser.firstname} ${foundUser.lastname}` : "Unknown Author";
    };

    const textStyle = {
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    };
    const displayedWishlist = wishlistBlogs.filter(blog => {
        if (!blog) return false;

        if (selectedCategory !== 'All') {
            return blog.category === selectedCategory;
        }

        return true;
    });

    if (loading) {
        return <div className="text-center p-5 text-muted fw-semibold">Loading your wishlist...</div>;
    }

    return (
        <div className="container">
            <div className="row" style={{ margin: "100px 0px 20px 0px" }}>
                <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center">
                        <h2 className="fw-bold text-primary">My Wishlist</h2>
                        <select
                            className="form-select"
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
                    <hr />
                </div>
            </div>


            <div className="row">
                {displayedWishlist.length > 0 ? (
                    displayedWishlist.map((blog) => (
                        <div key={blog._id} className="col-lg-4 col-md-6 mb-4">

                            {/*image */}
                            <div className="card h-100 shadow-sm border-0 bg-white rounded overflow-hidden">
                                <img
                                    src={blog.blogImagePath}
                                    alt={blog.title}
                                    className="card-img-top"
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />

                                {/* card body */}
                                <div className="card-body d-flex flex-column p-3">
                                    {/* titale and like button */}
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <h5 className="card-title fw-bold text-primary mb-0" style={{ fontSize: '1.15rem' }}>
                                            {blog.title}
                                        </h5>

                                        <LikeButton
                                            blogId={blog._id}
                                            initialLiked={true}
                                            onStateToggle={(isLiked) => handleUnlikeAction(blog._id, isLiked)}
                                        />
                                    </div>

                                    <p className="text-secondary mb-1 small">
                                        <strong>Category : </strong> {blog.category}
                                    </p>

                                    <p className="text-secondary mb-1 small">
                                        <strong>Author : </strong> {getAuthorName(blog.userId)}
                                    </p>

                                    <p className="card-text text-muted small mt-1 flex-grow-1" style={textStyle}>
                                        {blog.description}
                                    </p>

                                    {/* read more */}
                                    <div className="mt-3">
                                        <button
                                            className="btn btn-outline-primary btn-sm w-100 fw-semibold"
                                            data-bs-toggle="modal"
                                            data-bs-target="#viewBlogModal"
                                            onClick={() => setSelectedBlog(blog)}
                                        >
                                            Read More
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))
                ) : (
                    wishlistBlogs.length === 0 ? (
                        <EmptyState
                            icon="fa-solid fa-heart-crack"
                            title="Your wishlist is empty!"
                            message="Explore our blog collection to add your favorite items here."
                        />
                    ) : (
                        <EmptyState
                            icon="fa-solid fa-magnifying-glass"
                            title="No blogs found!"
                            message={`There are no blog posts found for the "${selectedCategory}" category in your wishlist.`}
                        />
                    )


                )}
            </div>


            {/* Modal */}
            <BlogViewModal
                blogData={selectedBlog}
                onClose={() => setSelectedBlog(null)}
            />
        </div>
    );
};

export default Wishlist;
