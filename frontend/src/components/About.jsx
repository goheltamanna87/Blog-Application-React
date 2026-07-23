import React from 'react'
import HomeCarousel from './HomeCarousel'
import image from '../assets/teamimg.jpg';

const About = () => {
    return (
        <div style={{ marginTop: '120px' }}>
            <div className="container my-5">
                <div className="row align-items-center">
                    {/* Left Side: Image  */}
                    <div className="col-md-6 mb-4 mb-md-0">
                        <img src={image} className="img-fluid rounded shadow-lg w-100"
                            style={{ height: '380px', objectFit: 'cover', width: '100%' }} />
                    </div>

                    {/* Right Side: English Content  */}
                    <div className="col-md-6">
                        <h2 className="section-title text-primary fw-bold">Who We Are</h2>
                        <p className="lead mt-3">Empowering voices and sharing stories across the globe.</p>
                        <p>Welcome to <b>Blog Application</b>, a creative space designed for thinkers, writers, and readers. Our
                            mission is to provide a seamless platform where your unique ideas can reach a global audience.
                            Whether you are a tech enthusiast, a traveler, or a professional storyteller, this is your home.</p>

                        <div className="mt-4">
                            <div className="d-flex mb-3">
                                <i className="fas fa-check-circle text-primary fs-5 me-3 mt-1"></i>
                                <div>
                                    <h5 className="mb-0">Easy to Create</h5>
                                    <p className="text-muted">A simple and distraction-free editor for your convenience.</p>
                                </div>
                            </div>

                            <div className="d-flex mb-3">
                                <i className="fas fa-check-circle text-primary fs-5 me-3 mt-1"></i>
                                <div>
                                    <h5 className="mb-0">Engaging Community</h5>
                                    <p className="text-muted">Connect with thousands of readers through likes and comments.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="container-fluid bg-light py-5 shadow-sm">
                <div className="container text-center">
                    <div className="row">
                        <div className="col-md-4">
                            <h2 className="fw-bold text-primary">500+</h2>
                            <p className="text-secondary">Active Writers</p>
                        </div>
                        <div className="col-md-4">
                            <h2 className="fw-bold text-primary">2,000+</h2>
                            <p className="text-secondary">Stories Published</p>
                        </div>
                        <div className="col-md-4">
                            <h2 className="fw-bold text-primary">10k+</h2>
                            <p className="text-secondary">Happy Readers</p>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default About
