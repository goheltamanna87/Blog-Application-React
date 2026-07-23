import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/logoicon2.png';
import profileImg from '../assets/artist4.png';
import '../styles/Navbar.css';
import { getLoginUser } from '../api/AuthApi';

function Navbar() {
    const location = useLocation();
    const [user, setUser] = useState(null);

    const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";


    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const response = await getLoginUser();
                if (response.status === 200 && response.data) {
                    setUser(response.data.userdetail);
                }
            } catch (error) {
                console.error("Profile API Error:", error);
            }
        };
        fetchProfileData();
    }, []);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark">
            <div className="container-fluid">

                <Link to="/home">
                    <img
                        src={logoImg}
                        alt="Logo"
                        width="120"
                        height="auto"
                        style={{ objectFit: 'contain' }}
                        className="ms-3 ms-lg-4"
                    />
                </Link>

                <button
                    className="navbar-toggler me-2"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto me-3 mb-2 mb-lg-0 align-items-start align-items-lg-center">
                        <li className="nav-item">
                            <Link className={isActive('/home')} to="/home">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={isActive('/about')} to="/about">About Us</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={isActive('/contact')} to="/contact">Contact Us</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={isActive('/createblog')} to="/createblog">Create Blog</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={isActive('/wishlist')} to="/wishlist">Wishlist</Link>
                        </li>
                    </ul>

                    <div className="text-center mb-2 mb-lg-0 me-lg-3">
                        <div className="profile-pic">
                            <Link to="/profile">
                                <img
                                    src={user?.userImagePath ? user.userImagePath : profileImg}
                                    id="navProfilePic"
                                    alt="Profile"
                                    className={`rounded-circle ${location.pathname === '/profile' ? 'active-profile' : ''}`}
                                    width="50"
                                    height="50"
                                    style={{
                                        objectFit: 'cover',
                                        transition: 'all 0.3s ease'
                                    }}
                                />
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
