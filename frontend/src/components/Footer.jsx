import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
    return (
        <footer className="footer-section mt-5">
            <div className="container">
                <div className="row pt-5 pb-4">
                    {/* About Section */}
                    <div className="col-md-4 mb-4">
                        <h5 className="footer-title">Blog Application</h5>
                        <p className="footer-text">
                            Share your thoughts and stories with the world. Our platform provides you with the best
                            blogging experience to reach a global audience.
                        </p>
                        <div className="social-links">
                            <Link to="" target="_blank" rel="noreferrer"><i className="fab fa-facebook"></i></Link>
                            <Link to="" target="_blank" rel="noreferrer"><i className="fab fa-twitter"></i></Link>
                            <Link to="" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></Link>
                            <Link to="" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4 text-md-center">
                        <h5 className="footer-title">Quick Links</h5>
                        <ul className="list-unstyled footer-links">
                            <li><Link to="/home">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                            <li><Link to="/create-blog">Create Blog</Link></li>
                            <li><Link to="/wishlist">Wishlist</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-md-4 mb-4">
                        <h5 className="footer-title">Contact Info</h5>
                        <ul className="list-unstyled footer-text">
                            <li><i className="fas fa-map-marker-alt me-2"></i> Rajkot, Gujarat, India</li>
                            <li><i className="fas fa-phone me-2"></i> +91 12345 67890</li>
                            <li><i className="fas fa-envelope me-2"></i> Demo@blogapp.com</li>
                        </ul>
                    </div>
                </div>

                <hr className="footer-hr" />

                <div className="row pb-3">
                    <div className="col-12 text-center">
                        <p className="copyright-text">
                            © 2026 Blog Application | All Rights Reserved | Designed with by Gohel Tamanna
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
