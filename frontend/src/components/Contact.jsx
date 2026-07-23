import React from 'react'
import '../styles/Contact.css'

const Contact = () => {
    return (
        <div className="container my-5">
            <div className="text-center mb-5" style={{ marginTop: '120px' }}>
                <h2 className="fw-bold text-primary">Get In Touch</h2>
                <p className="text-muted">Have any questions? We'd love to hear from you.</p>
            </div>

            <div className="row g-5">
                {/* Left Side: Contact Details  */}
                <div className="col-md-5">
                    <div className="card contact-card shadow-sm p-4 h-100">
                        <h4 className="fw-bold mb-4">Contact Information</h4>

                        <div className="d-flex align-items-center mb-4">
                            <div className="contact-info-icon"><i className="fas fa-map-marker-alt"></i></div>
                            <div>
                                <h6 className="mb-0 fw-bold">Address</h6>
                                <p className="text-muted mb-0">123 Blog Street, Rajkot, Gujarat</p>
                            </div>
                        </div>

                        <div className="d-flex align-items-center mb-4">
                            <div className="contact-info-icon"><i className="fas fa-phone-alt"></i></div>
                            <div>
                                <h6 className="mb-0 fw-bold">Phone</h6>
                                <p className="text-muted mb-0">+91 12345 67890</p>
                            </div>
                        </div>

                        <div className="d-flex align-items-center mb-4">
                            <div className="contact-info-icon"><i className="fas fa-envelope"></i></div>
                            <div>
                                <h6 className="mb-0 fw-bold">Email</h6>
                                <p className="text-muted mb-0">Demo@blogapp.com</p>
                            </div>
                        </div>

                        <div className="mt-4">
                            <h6 className="fw-bold mb-3">Follow Us</h6>
                            <div className="d-flex gap-3">
                                <a href="#" className="text-primary fs-4"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="text-info fs-4"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="text-danger fs-4"><i className="fab fa-instagram"></i></a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Contact Form */}
                <div className="col-md-7">
                    <div className="card contact-card shadow-sm p-4">
                        <h4 className="fw-bold mb-4">Send a Message</h4>
                        <form>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">First Name</label>
                                    <input type="text" className="form-control" placeholder="Enter First Name" />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Last Name</label>
                                    <input type="text" className="form-control" placeholder="Enter Last Name" />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email Address</label>
                                <input type="email" className="form-control" placeholder="name@example.com" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Subject</label>
                                <input type="text" className="form-control" placeholder="How can we help?" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Message</label>
                                <textarea className="form-control" rows="4" placeholder="Your message here..."></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
